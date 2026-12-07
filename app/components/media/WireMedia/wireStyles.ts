/** Slow settle animation the wireframe layers play while their card is hovered. */
export const WIRE_MOTION = 'transition-transform duration-600 ease-standard';

/** A photo background drifts back a little while its card is hovered. */
export const BACKDROP_MOTION = 'group-hover/card:scale-104 group-hover/card:-translate-x-1.5';

/**
 * The two pages of the hero, tilted against each other, and how they move apart while their
 * card is hovered. Shared by the wireframe hero and the real screenshots that replace it.
 */
export const HERO_PAGE_BACK =
  'absolute top-18/100 left-5/100 h-full w-54/100 -rotate-7 rounded-xl group-hover/card:-translate-x-3 group-hover/card:-translate-y-2 group-hover/card:-rotate-10';
export const HERO_PAGE_FRONT =
  'absolute top-9/100 right-4/100 h-full w-1/2 rotate-5 rounded-xl group-hover/card:translate-x-2.5 group-hover/card:-translate-y-3.5 group-hover/card:rotate-8';

/** Tiny uppercase chip and lane label text used inside the wireframes. */
export const WIRE_LABEL = 'font-mono text-nano font-medium tracking-label uppercase';
