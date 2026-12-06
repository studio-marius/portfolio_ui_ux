/*
 * Captures the Toolbox animation frame by frame in Chromium (Playwright) and Safari
 * (safaridriver, plain WebDriver over HTTP). Playwright's own WebKit build cannot render 3D CSS
 * (no depth sorting, no backface-visibility), so it is only used for keyboard and touch checks.
 *
 * Needs the lab server (`npm run toolbox:lab`). For Safari, run `safaridriver -p 4444` and allow
 * remote automation in Safari's Developer settings. Usage:
 *   node scripts/toolbox-lab/capture.ts <output-folder> [label]
 * Env: TOOLBOX_BROWSERS=chromium,safari,webkit  TOOLBOX_SETS=11,14,long,current
 * Writes PNG frames, state.json and index.html (contact sheet) into <output-folder>/<label>/.
 *
 * Frames are deterministic: the lab page runs on a manual clock (see manual-clock.ts) that only
 * moves when this script advances it.
 */
import { execFile } from 'node:child_process';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import path from 'node:path';
import { chromium, webkit, type Browser, type Page } from 'playwright';

const LAB_URL = 'http://localhost:5199/';
const SAFARI_DRIVER_URL = 'http://localhost:4444';
const FRAME_STEP_MS = 80;
const ANIMATION_WINDOW_MS = 1200;
const SETTLE_MS = 2000;
const WIDTHS = [1280, 375] as const;
const BUTTON = '.tb button[aria-expanded]';
const CARD = '.tb-card, .tb-tile';

const outputRoot = process.argv[2];
const label = process.argv[3] ?? 'run';
if (!outputRoot) {
  console.error('Usage: node scripts/toolbox-lab/capture.ts <output-folder> [label]');
  process.exit(1);
}
const outputDirectory = path.resolve(outputRoot, label);
const browsers = (process.env.TOOLBOX_BROWSERS ?? 'chromium,safari,webkit').split(',');
const sets = (process.env.TOOLBOX_SETS ?? '11,14,long,current').split(',');
const run = promisify(execFile);
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type Frame = { file: string; caption: string };
type Scenario = { name: string; frames: Frame[]; notes: string[] };
const scenarios: Scenario[] = [];

/** What the scenarios need from a browser. */
type Driver = {
  name: string;
  open(width: number, query: string): Promise<void>;
  evaluate<T>(script: string): Promise<T>;
  click(selector: string, index?: number): Promise<void>;
  hover(selector: string, index?: number): Promise<void>;
  moveAway(): Promise<void>;
  press(key: string): Promise<void>;
  screenshot(file: string): Promise<void>;
  closePage(): Promise<void>;
  quit(): Promise<void>;
};

/** Expression run in the page: transforms and focus, to compare settled states. */
const READ_STATE = `(() => {
  const transformOf = (selector) => Array.from(document.querySelectorAll(selector)).map((element) => getComputedStyle(element).transform);
  const button = document.querySelector('${BUTTON}');
  const active = document.activeElement;
  return JSON.stringify({
    expanded: button && button.getAttribute('aria-expanded'),
    lid: transformOf('.tb-lid'),
    cards: transformOf('${CARD}').slice(0, 3),
    rows: transformOf('.tb-row'),
    progress: ['.tb-lid:--lid-p', '.tb-hasp:--hasp-p', '.tb-row:--row-p'].map((entry) => {
      const [selector, name] = entry.split(':');
      const element = document.querySelector(selector);
      return element ? selector + ' ' + getComputedStyle(element).getPropertyValue('-' + '-' + name.slice(2)).trim() : null;
    }),
    active: active ? active.tagName + '.' + (active.getAttribute('class') || '') + ' "' + (active.textContent || '').trim().slice(0, 30) + '"' : null,
  });
})()`;

function playwrightDriver(
  browser: Browser,
  options: { isTouch?: boolean; isReducedMotion?: boolean } = {},
): Driver {
  let page: Page | undefined;
  const current = () => {
    if (!page) throw new Error('no page open');
    return page;
  };
  return {
    name: browser.browserType().name(),
    async open(width, query) {
      const context = await browser.newContext({
        viewport: { width, height: 1000 },
        deviceScaleFactor: 2,
        hasTouch: options.isTouch ?? false,
        isMobile: options.isTouch === true && browser.browserType().name() === 'chromium',
        reducedMotion: options.isReducedMotion ? 'reduce' : 'no-preference',
      });
      page = await context.newPage();
      page.on('pageerror', (error) => console.error('pageerror:', error.message));
      await page.goto(`${LAB_URL}?clock=manual&${query}`);
      await page.waitForSelector('.tb');
      await page.evaluate(() => document.fonts.ready);
    },
    evaluate: <T>(script: string) => current().evaluate(script) as Promise<T>,
    async click(selector, index = 0) {
      const locator = current().locator(selector).nth(index);
      if (options.isTouch) await locator.tap({ force: true });
      else await locator.click({ force: true });
    },
    async hover(selector, index = 0) {
      await current().locator(selector).nth(index).hover({ force: true });
    },
    async moveAway() {
      await current().mouse.move(2, 2);
    },
    async press(key) {
      await current().keyboard.press(key);
    },
    async screenshot(file) {
      await current().getByTestId('stage').screenshot({ path: file });
    },
    async closePage() {
      await current().context().close();
      page = undefined;
    },
    quit: () => browser.close(),
  };
}

/** Minimal WebDriver client for safaridriver. */
async function safariDriver(): Promise<Driver> {
  const request = async (method: string, route: string, body?: unknown) => {
    const response = await fetch(`${SAFARI_DRIVER_URL}${route}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const json = (await response.json()) as { value: unknown };
    if (!response.ok) throw new Error(`${method} ${route}: ${JSON.stringify(json.value)}`);
    return json.value;
  };
  const session = (await request('POST', '/session', {
    capabilities: { alwaysMatch: { browserName: 'safari' } },
  })) as { sessionId: string };
  const base = `/session/${session.sessionId}`;
  const ELEMENT_KEY = 'element-6066-11e4-a52e-4f735466cecf';
  const find = async (selector: string, index: number) => {
    const elements = (await request('POST', `${base}/elements`, {
      using: 'css selector',
      value: selector,
    })) as Record<string, string>[];
    const id = elements[index]?.[ELEMENT_KEY];
    if (!id) throw new Error(`not found: ${selector}[${index}]`);
    return id;
  };
  const pointer = async (origin: unknown, x: number, y: number) => {
    const moves: unknown[] = [{ type: 'pointerMove', duration: 0, origin, x, y }];
    await request('POST', `${base}/actions`, {
      actions: [{ type: 'pointer', id: 'mouse', parameters: { pointerType: 'mouse' }, actions: moves }],
    });
  };
  return {
    name: 'safari',
    async open(width, query) {
      await request('POST', `${base}/window/rect`, { width, height: 1000 });
      await request('POST', `${base}/url`, { url: `${LAB_URL}?clock=manual&${query}` });
      for (let attempt = 0; attempt < 100; attempt += 1) {
        const isReady = await request('POST', `${base}/execute/sync`, {
          script:
            'return !!document.querySelector(".tb") && document.fonts.status === "loaded" && typeof window.__advanceClock === "function"',
          args: [],
        });
        if (isReady === true) break;
        await sleep(100);
      }
      const innerWidth = (await request('POST', `${base}/execute/sync`, {
        script: 'return window.innerWidth',
        args: [],
      })) as number;
      if (innerWidth !== width) {
        console.warn(`safari: asked for ${width}px, got innerWidth ${innerWidth}px`);
      }
    },
    evaluate: async <T>(script: string) =>
      (await request('POST', `${base}/execute/sync`, { script: `return ${script}`, args: [] })) as T,
    // safaridriver's element clicks and pointer-action clicks only register now and then, so
    // Safari toggles through the element's own click(). Rendering and animation are still
    // Safari's; real pointer hit-testing is covered by the Chromium and WebKit runs.
    async click(selector, index = 0) {
      await request('POST', `${base}/execute/sync`, {
        script: 'document.querySelectorAll(arguments[0])[arguments[1]].click()',
        args: [selector, index],
      });
    },
    async hover(selector, index = 0) {
      await pointer({ [ELEMENT_KEY]: await find(selector, index) }, 0, 0);
    },
    async moveAway() {
      await pointer('viewport', 1, 1);
    },
    async press() {
      throw new Error('keyboard is tested with Playwright only');
    },
    // WebKit renders element screenshots without 3D compositing (flat, in DOM order), so this
    // takes the whole viewport and crops it to the stage with macOS's sips.
    async screenshot(file) {
      const base64 = (await request('GET', `${base}/screenshot`)) as string;
      const fullFile = `${file}.full.png`;
      await writeFile(fullFile, Buffer.from(base64, 'base64'));
      const [x, y, width, height] = (await request('POST', `${base}/execute/sync`, {
        script:
          'const r = document.querySelector("[data-testid=stage]").getBoundingClientRect(); const d = devicePixelRatio; return [r.x, r.y, r.width, Math.min(r.height, innerHeight - r.y)].map((v) => Math.round(v * d))',
        args: [],
      })) as number[];
      await run('sips', ['-c', String(height), String(width), '--cropOffset', String(y), String(x), fullFile, '--out', file]);
      await rm(fullFile);
    },
    async closePage() {},
    async quit() {
      await request('DELETE', base);
    },
  };
}

/** Moves the page's manual clock. A short real wait first lets React commit and run effects. */
async function advance(driver: Driver, ms: number) {
  await sleep(30);
  await driver.evaluate(`window.__advanceClock(${ms})`);
}

function newScenario(name: string): Scenario {
  const scenario: Scenario = { name, frames: [], notes: [] };
  scenarios.push(scenario);
  return scenario;
}

async function shoot(driver: Driver, scenario: Scenario, caption: string) {
  await mkdir(path.join(outputDirectory, scenario.name), { recursive: true });
  const file = `${scenario.name}/${String(scenario.frames.length).padStart(3, '0')}.png`;
  await driver.screenshot(path.join(outputDirectory, file));
  scenario.frames.push({ file, caption });
}

async function recordFor(driver: Driver, scenario: Scenario, durationMs: number, prefix: string) {
  for (let elapsed = 0; elapsed <= durationMs; elapsed += FRAME_STEP_MS) {
    // The 3D box must never make the page scroll sideways.
    const overflowX = await driver.evaluate<number>(
      'document.documentElement.scrollWidth - window.innerWidth',
    );
    const overflowNote = overflowX > 0 ? ` OVERFLOW-X ${overflowX}px` : '';
    await shoot(driver, scenario, `${prefix} +${elapsed}ms${overflowNote}`);
    await advance(driver, FRAME_STEP_MS);
  }
}

async function note(driver: Driver, scenario: Scenario, caption: string) {
  scenario.notes.push(`${caption}: ${await driver.evaluate<string>(READ_STATE)}`);
}

async function cycle(driver: Driver, width: number, set: string) {
  const scenario = newScenario(`cycle-${driver.name}-${width}-${set}`);
  await driver.open(width, `set=${set}`);
  await shoot(driver, scenario, 'closed');
  await driver.click(BUTTON);
  await recordFor(driver, scenario, ANIMATION_WINDOW_MS, 'opening');
  await advance(driver, SETTLE_MS);
  await shoot(driver, scenario, 'open (settled)');
  await note(driver, scenario, 'open');
  await driver.click(BUTTON);
  await recordFor(driver, scenario, ANIMATION_WINDOW_MS, 'closing');
  await advance(driver, SETTLE_MS);
  await shoot(driver, scenario, 'closed (settled)');
  await note(driver, scenario, 'closed');
  await driver.closePage();
}

async function rapidClicks(driver: Driver, width: number) {
  for (const clickCount of [5, 6]) {
    const scenario = newScenario(`rapid${clickCount}-${driver.name}-${width}`);
    await driver.open(width, 'set=11');
    for (let click = 1; click <= clickCount; click += 1) {
      await driver.click(BUTTON);
      await advance(driver, 60);
      await shoot(driver, scenario, `after click ${click}`);
    }
    await recordFor(driver, scenario, ANIMATION_WINDOW_MS, 'after clicks');
    await advance(driver, SETTLE_MS);
    await shoot(driver, scenario, `settled (expect ${clickCount % 2 ? 'open' : 'closed'})`);
    await note(driver, scenario, 'settled');
    await driver.closePage();
  }
}

async function hoverDuringAnimation(driver: Driver, width: number) {
  const scenario = newScenario(`hover-${driver.name}-${width}`);
  await driver.open(width, 'set=11');
  await driver.hover(BUTTON);
  await advance(driver, 400);
  await shoot(driver, scenario, 'hover closed box');
  await driver.click(BUTTON);
  await advance(driver, 240);
  await driver.moveAway();
  await recordFor(driver, scenario, 480, 'opening, pointer left');
  await advance(driver, SETTLE_MS);
  await driver.hover(CARD, 0);
  await advance(driver, 400);
  await shoot(driver, scenario, 'hover first card (open)');
  await driver.hover(CARD, 1);
  await advance(driver, 400);
  await shoot(driver, scenario, 'hover second card (open)');
  await driver.click(BUTTON);
  await advance(driver, 160);
  await driver.hover(BUTTON);
  await recordFor(driver, scenario, ANIMATION_WINDOW_MS, 'closing, hovering front');
  await advance(driver, SETTLE_MS);
  await shoot(driver, scenario, 'closed (settled)');
  await note(driver, scenario, 'settled');
  await driver.closePage();
}

async function reducedMotion(driver: Driver, width: number) {
  const scenario = newScenario(`reduced-${driver.name}-${width}`);
  await driver.open(width, 'set=11&reduced=1');
  await driver.click(BUTTON);
  await recordFor(driver, scenario, 400, 'opening (reduced)');
  await advance(driver, SETTLE_MS);
  await shoot(driver, scenario, 'open (settled)');
  await driver.click(BUTTON);
  await recordFor(driver, scenario, 400, 'closing (reduced)');
  await advance(driver, SETTLE_MS);
  await shoot(driver, scenario, 'closed (settled)');
  await note(driver, scenario, 'settled');
  await driver.closePage();
}

async function defaultOpen(driver: Driver, width: number) {
  const scenario = newScenario(`default-open-${driver.name}-${width}`);
  await driver.open(width, 'set=11&defaultOpen=1');
  await shoot(driver, scenario, 'defaultOpen, first paint');
  await advance(driver, SETTLE_MS);
  await shoot(driver, scenario, 'defaultOpen, settled');
  await note(driver, scenario, 'state');
  await driver.closePage();
}

/** Keyboard and focus only (no 3D involved), so Playwright's WebKit is fine here. */
async function keyboard(driver: Driver, width: number) {
  const scenario = newScenario(`keyboard-${driver.name}-${width}`);
  await driver.open(width, 'set=11');
  // WebKit only tabs to buttons/links with Alt, like Safari's default setting.
  const tabKey = driver.name === 'webkit' ? 'Alt+Tab' : 'Tab';
  await driver.press(tabKey);
  await shoot(driver, scenario, 'Tab → button focused');
  await note(driver, scenario, 'after Tab');
  await driver.press('Enter');
  await advance(driver, SETTLE_MS);
  await shoot(driver, scenario, 'Enter → open');
  await note(driver, scenario, 'after Enter');
  for (let index = 1; index <= 3; index += 1) {
    await driver.press(tabKey);
    await advance(driver, 400);
    await shoot(driver, scenario, `Tab ${index} inside`);
    await note(driver, scenario, `Tab ${index}`);
  }
  await driver.press('Escape');
  await advance(driver, SETTLE_MS);
  await shoot(driver, scenario, 'Escape → closed');
  await note(driver, scenario, 'after Escape');
  await driver.press('Space');
  await advance(driver, SETTLE_MS);
  await shoot(driver, scenario, 'Space → open');
  await note(driver, scenario, 'after Space');
  await driver.press('Escape');
  await advance(driver, SETTLE_MS);
  for (let index = 1; index <= 2; index += 1) await driver.press(tabKey);
  await note(driver, scenario, 'closed, 2 Tabs after the button (must not land inside the box)');
  await driver.closePage();
}

async function touch(browser: Browser) {
  const driver = playwrightDriver(browser, { isTouch: true });
  const scenario = newScenario(`touch-${driver.name}-375`);
  await driver.open(375, 'set=11');
  await driver.click(BUTTON);
  await recordFor(driver, scenario, ANIMATION_WINDOW_MS, 'tap open');
  await advance(driver, SETTLE_MS);
  await driver.click(CARD, 2);
  await advance(driver, 400);
  await shoot(driver, scenario, 'tap third card');
  await driver.click(BUTTON);
  await advance(driver, SETTLE_MS);
  await shoot(driver, scenario, 'tap close (settled)');
  await note(driver, scenario, 'settled');
  await driver.closePage();
}

function contactSheet(): string {
  const escape = (text: string) =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const sections = scenarios
    .map((scenario) => {
      const figures = scenario.frames
        .map(
          (frame) =>
            `<figure><img src="${frame.file}" loading="lazy"><figcaption>${escape(frame.caption)}</figcaption></figure>`,
        )
        .join('');
      const notes = scenario.notes.map((line) => `<pre>${escape(line)}</pre>`).join('');
      return `<section><h2>${scenario.name}</h2><div class="grid">${figures}</div>${notes}</section>`;
    })
    .join('\n');
  return `<!doctype html><meta charset="utf-8"><title>Toolbox frames: ${label}</title>
<style>body{font:13px system-ui;margin:24px;background:#eee}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px}
figure{margin:0;background:#fff;padding:4px}img{width:100%;display:block}figcaption{font:11px ui-monospace,monospace}pre{white-space:pre-wrap;font-size:11px}</style>
<h1>Toolbox frames: ${label}</h1>${sections}`;
}

async function runAnimationScenarios(driver: Driver) {
  for (const width of WIDTHS) {
    for (const set of sets) await cycle(driver, width, set);
    await rapidClicks(driver, width);
    await hoverDuringAnimation(driver, width);
    await reducedMotion(driver, width);
    await defaultOpen(driver, width);
  }
}

if (browsers.includes('chromium')) {
  const browser = await chromium.launch();
  const driver = playwrightDriver(browser);
  await runAnimationScenarios(driver);
  for (const width of WIDTHS) await keyboard(driver, width);
  await touch(browser);
  await browser.close();
  console.log('chromium done');
}
if (browsers.includes('safari')) {
  const driver = await safariDriver();
  try {
    await runAnimationScenarios(driver);
  } finally {
    await driver.quit();
  }
  console.log('safari done');
}
if (browsers.includes('webkit')) {
  const browser = await webkit.launch();
  const driver = playwrightDriver(browser);
  for (const width of WIDTHS) await keyboard(driver, width);
  await touch(browser);
  await browser.close();
  console.log('webkit (keyboard and touch only) done');
}

await writeFile(path.join(outputDirectory, 'index.html'), contactSheet());
await writeFile(path.join(outputDirectory, 'state.json'), JSON.stringify(scenarios, null, 2));
console.log(`Contact sheet: ${path.join(outputDirectory, 'index.html')}`);
