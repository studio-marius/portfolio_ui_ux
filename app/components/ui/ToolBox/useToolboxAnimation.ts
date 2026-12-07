import { useEffect, useRef, type RefObject } from 'react';
import { animate, useReducedMotion, type AnimationPlaybackControls } from 'motion/react';

/*
 * Motion only animates progress values (CSS custom properties, 0 = closed, 1 = open) on the
 * moving parts. toolbox.css turns them into transforms, so sizes and row positions can change
 * at any time without fighting a running animation:
 *   --hasp-p  on the hasp    0 = hanging over the staple, 1 = flipped up and out
 *   --lid-p   on the lid     0 = closed, 1 = open (springs can overshoot past 1)
 *   --row-p   on each row    0 = sunk inside the box, 1 = risen out of it
 *   --bump    on the stage   a small vertical shake in px when the lid lands; the box and
 *                            the layer with the staple both inherit it, so they move together
 *   --note-p  on the note    0 = tucked behind the box, 1 = slid out beside it (optional)
 */

type ToolboxAnimationOptions = {
  isOpen: boolean;
  rowCount: number;
  lidRef: RefObject<HTMLElement | null>;
  haspRef: RefObject<HTMLElement | null>;
  bumpRef: RefObject<HTMLElement | null>;
  noteRef?: RefObject<HTMLElement | null>;
  /** Row elements by row index, back row = 0. */
  rowElementsRef: RefObject<Map<number, HTMLElement>>;
};

type Parts = {
  lid: HTMLElement;
  hasp: HTMLElement;
  stage: HTMLElement;
  rows: HTMLElement[];
  note: HTMLElement | null;
};

const LID_LANDED = 0.01;

function readProgress(element: HTMLElement, name: string): number {
  return Number.parseFloat(getComputedStyle(element).getPropertyValue(name)) || 0;
}

/**
 * Plays the open and close sequences. Each toggle stops whatever is still running and starts
 * the new sequence from the parts' current positions, so rapid clicks never leave the box in a
 * mixed state:
 *   open:  hasp flips up → lid swings open → rows rise, back row first → note slides out
 *   close: rows sink fully into the box and the note slides back → lid drops and lands →
 *          hasp falls back over the staple
 * With reduced motion every part jumps straight to its end position.
 */
export function useToolboxAnimation({
  isOpen,
  rowCount,
  lidRef,
  haspRef,
  bumpRef,
  noteRef,
  rowElementsRef,
}: ToolboxAnimationOptions) {
  const isReducedMotion = useReducedMotion() ?? false;
  const runIdRef = useRef(0);
  const runningRef = useRef<AnimationPlaybackControls[]>([]);
  /** The state the parts were last sent towards (the first render is already drawn there). */
  const targetOpenRef = useRef(isOpen);

  useEffect(() => {
    const lid = lidRef.current;
    const hasp = haspRef.current;
    const stage = bumpRef.current;
    if (!lid || !hasp || !stage) return;
    const rows = Array.from({ length: rowCount }, (_, index) =>
      rowElementsRef.current.get(index),
    ).filter((row): row is HTMLElement => row !== undefined);
    const parts: Parts = { lid, hasp, stage, rows, note: noteRef?.current ?? null };
    const track = (controls: AnimationPlaybackControls) => {
      runningRef.current.push(controls);
      return controls;
    };

    if (targetOpenRef.current === isOpen) {
      // Only the rows changed (repacked): bring rows that were just added to the others.
      const target = isOpen ? 1 : 0;
      for (const row of rows) {
        if (readProgress(row, '--row-p') === target) continue;
        track(animate(row, { '--row-p': target }, isOpen && !isReducedMotion ? ROW_RISE : INSTANT));
      }
      return;
    }

    targetOpenRef.current = isOpen;
    const runId = runIdRef.current + 1;
    runIdRef.current = runId;
    for (const controls of runningRef.current) controls.stop();
    runningRef.current = [];
    const isCurrentRun = () => runIdRef.current === runId;

    if (isReducedMotion) {
      jumpTo(parts, isOpen ? 1 : 0, track);
    } else if (isOpen) {
      playOpen(parts, track);
    } else {
      void playClose(parts, track, isCurrentRun);
    }
  }, [isOpen, rowCount, isReducedMotion, lidRef, haspRef, bumpRef, noteRef, rowElementsRef]);

  useEffect(() => {
    const running = runningRef;
    return () => {
      for (const controls of running.current) controls.stop();
    };
  }, []);
}

type Track = (controls: AnimationPlaybackControls) => AnimationPlaybackControls;

const INSTANT = { duration: 0 };
const ROW_RISE = { type: 'spring', stiffness: 240, damping: 18 } as const;

function jumpTo({ lid, hasp, stage, rows, note }: Parts, progress: number, track: Track) {
  if (note) track(animate(note, { '--note-p': progress }, INSTANT));
  track(animate(hasp, { '--hasp-p': progress }, INSTANT));
  track(animate(lid, { '--lid-p': progress }, INSTANT));
  track(animate(stage, { '--bump': 0 }, INSTANT));
  for (const row of rows) track(animate(row, { '--row-p': progress }, INSTANT));
}

function playOpen({ lid, hasp, stage, rows, note }: Parts, track: Track) {
  // No spring on the hasp: an overshoot would swing it through the lip.
  track(animate(hasp, { '--hasp-p': 1 }, { duration: 0.18, ease: 'easeOut' }));
  track(
    animate(
      lid,
      { '--lid-p': 1 },
      { type: 'spring', stiffness: 170, damping: 14, mass: 0.9, delay: 0.1 },
    ),
  );
  track(
    animate(stage, { '--bump': [0, 3, -1.5, 0] }, { duration: 0.45, delay: 0.1, ease: 'easeOut' }),
  );
  // The lid is nearly upright before the back row clears the rim, so nothing passes through it.
  rows.forEach((row, index) => {
    track(animate(row, { '--row-p': 1 }, { ...ROW_RISE, delay: 0.26 + index * 0.06 }));
  });
  // Slides out from behind the box as the last row comes up.
  if (note) {
    const delay = 0.26 + Math.max(rows.length - 1, 0) * 0.06;
    track(animate(note, { '--note-p': 1 }, { type: 'spring', stiffness: 150, damping: 19, delay }));
  }
}

async function playClose(
  { lid, hasp, stage, rows, note }: Parts,
  track: Track,
  isCurrentRun: () => boolean,
) {
  const frontToBack = [...rows].reverse();
  const sinking = frontToBack.map((row, index) =>
    track(
      animate(
        row,
        { '--row-p': 0 },
        { duration: 0.26, ease: [0.5, 0, 0.75, 0], delay: index * 0.035 },
      ),
    ),
  );
  if (note) {
    sinking.push(
      track(animate(note, { '--note-p': 0 }, { duration: 0.3, ease: [0.4, 0, 0.6, 1] })),
    );
  }
  // The lid only moves once every card is inside the box and the note is tucked away.
  await Promise.all(sinking);
  if (!isCurrentRun()) return;

  const lidProgress = readProgress(lid, '--lid-p');
  if (lidProgress > LID_LANDED) {
    await track(
      animate(
        lid,
        { '--lid-p': [lidProgress, 0, 0.035, 0] },
        { duration: 0.46, times: [0, 0.66, 0.83, 1], ease: ['easeIn', 'easeOut', 'easeIn'] },
      ),
    );
    if (!isCurrentRun()) return;
    track(animate(stage, { '--bump': [0, 2.5, 0] }, { duration: 0.22, ease: 'easeOut' }));
  }
  // The hasp falls onto the staple and bounces once, never past it (it would pass behind the lip).
  const haspProgress = readProgress(hasp, '--hasp-p');
  if (haspProgress < LID_LANDED) {
    track(animate(hasp, { '--hasp-p': 0 }, INSTANT));
    return;
  }
  track(
    animate(
      hasp,
      { '--hasp-p': [haspProgress, 0, 0.03, 0] },
      { duration: 0.34, times: [0, 0.62, 0.8, 1], ease: ['easeIn', 'easeOut', 'easeIn'] },
    ),
  );
}
