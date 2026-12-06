/** How far a card may sit off its neat position: a small tilt and shift, so the cards look
 *  dropped into the box by hand rather than lined up. */
const MAX_TILT_DEGREES = 8;
const MAX_SHIFT_X = 4;
const MAX_SHIFT_Y = 4;

export type CardScatter = { tilt: number; shiftX: number; shiftY: number };

/** FNV-1a: a small, stable string hash. */
function hashString(text: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** A value in [-1, 1] from one byte of the hash. */
function signedByte(hash: number, byteIndex: number): number {
  return (((hash >>> (byteIndex * 8)) & 0xff) / 255) * 2 - 1;
}

/**
 * The card's offset from its neat position. Derived from the tool's name, not random, so the
 * prerendered page and the browser draw the same scatter and a card keeps its look when the
 * rows are repacked.
 */
export function cardScatter(name: string): CardScatter {
  const hash = hashString(name);
  return {
    tilt: Math.round(signedByte(hash, 0) * MAX_TILT_DEGREES * 10) / 10,
    shiftX: Math.round(signedByte(hash, 1) * MAX_SHIFT_X),
    shiftY: Math.round(signedByte(hash, 2) * MAX_SHIFT_Y),
  };
}
