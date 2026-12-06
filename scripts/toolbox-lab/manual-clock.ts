/*
 * Test hooks for frame captures, switched on by query parameters. Imported before anything
 * else in main.tsx, because Motion keeps a reference to requestAnimationFrame when it loads.
 *
 * ?clock=manual
 *   requestAnimationFrame and performance.now follow a virtual clock that only moves when
 *   `window.__advanceClock(ms)` is called. Element.prototype.animate is removed, so Motion
 *   uses its JavaScript loop (same values and timing) instead of Web Animations, which no
 *   page clock can drive. Works in any browser, including Safari through WebDriver.
 * ?reduced=1
 *   matchMedia reports prefers-reduced-motion: reduce (for drivers that cannot emulate it).
 */
type ClockWindow = { __advanceClock?: (ms: number) => Promise<void> };

const params = new URLSearchParams(window.location.search);

if (params.get('clock') === 'manual') {
  let virtualNow = performance.now();
  let nextFrameId = 1;
  const pendingFrames = new Map<number, FrameRequestCallback>();

  delete (Element.prototype as Partial<Element>).animate;
  performance.now = () => virtualNow;
  window.requestAnimationFrame = (callback) => {
    const id = nextFrameId++;
    pendingFrames.set(id, callback);
    return id;
  };
  window.cancelAnimationFrame = (id) => {
    pendingFrames.delete(id);
  };

  // Yields to the event loop after every frame, like a real browser, so promise callbacks
  // (an animation's `finished`) run before the next frame instead of after the whole advance.
  // A message-channel task, not setTimeout: Safari throttles timers in unfocused windows.
  const channel = new MessageChannel();
  const waiting: (() => void)[] = [];
  channel.port1.onmessage = () => waiting.shift()?.();
  const yieldToEventLoop = () =>
    new Promise<void>((resolve) => {
      waiting.push(resolve);
      channel.port2.postMessage(null);
    });
  (window as ClockWindow).__advanceClock = async (ms: number) => {
    for (let elapsed = 0; elapsed < ms; elapsed += 16) {
      virtualNow += Math.min(16, ms - elapsed);
      const callbacks = Array.from(pendingFrames.values());
      pendingFrames.clear();
      for (const callback of callbacks) callback(virtualNow);
      await yieldToEventLoop();
    }
  };
}

if (params.get('reduced') === '1') {
  const originalMatchMedia = window.matchMedia.bind(window);
  window.matchMedia = (query: string) => {
    if (!query.includes('prefers-reduced-motion')) return originalMatchMedia(query);
    // Motion asks "(prefers-reduced-motion)", which matches any preference except no-preference.
    const noop = () => undefined;
    const fakeList: Pick<
      MediaQueryList,
      'matches' | 'media' | 'onchange' | 'addEventListener' | 'removeEventListener'
    > & { addListener: () => void; removeListener: () => void; dispatchEvent: () => boolean } = {
      matches: !query.includes('no-preference'),
      media: query,
      onchange: null,
      addEventListener: noop,
      removeEventListener: noop,
      addListener: noop,
      removeListener: noop,
      dispatchEvent: () => false,
    };
    return fakeList as MediaQueryList;
  };
}

export {};
