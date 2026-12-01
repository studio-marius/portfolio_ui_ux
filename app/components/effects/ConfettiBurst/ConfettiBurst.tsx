import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { classNames } from '@/utils/classNames';
import { prefersReducedMotion, randomBetween } from '@/utils/motion';

/** Presses on these elements start a burst. Button links carry `data-confetti`. */
const CONFETTI_TRIGGER_SELECTOR = 'button, [data-confetti]';
const PARTICLE_COUNT = 22;
const COLOUR_CLASSES = [
  'bg-accent',
  'bg-marker-skills',
  'bg-marker-neutral',
  'bg-marker-contact',
  'bg-card',
  'bg-ink',
];
const EASING = 'cubic-bezier(0.15, 0.8, 0.3, 1)';

type ConfettiParticle = {
  id: number;
  originX: number;
  originY: number;
  width: number;
  height: number;
  isRound: boolean;
  colourClass: string;
  driftX: number;
  driftY: number;
  fallDistance: number;
  rotation: number;
  duration: number;
};

/** Builds one particle with random size, direction and spin. Only called from the event handler. */
function createParticle(
  id: number,
  index: number,
  originX: number,
  originY: number,
): ConfettiParticle {
  const width = randomBetween(5, 11);
  const isRound = Math.random() < 0.3;
  const angle = randomBetween(0, Math.PI * 2);
  const distance = randomBetween(40, 120);
  return {
    id,
    originX,
    originY,
    width,
    height: isRound ? width : width * randomBetween(0.4, 0.9),
    isRound,
    colourClass: COLOUR_CLASSES[index % COLOUR_CLASSES.length] ?? 'bg-accent',
    driftX: Math.cos(angle) * distance,
    driftY: Math.sin(angle) * distance - 30,
    fallDistance: randomBetween(90, 150),
    rotation: randomBetween(-360, 360),
    duration: randomBetween(750, 1200),
  };
}

function ConfettiPiece({
  particle,
  onFinish,
}: {
  particle: ConfettiParticle;
  onFinish: (id: number) => void;
}) {
  const pieceRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const piece = pieceRef.current;
    if (!piece || typeof piece.animate !== 'function') {
      onFinish(particle.id);
      return;
    }
    const { originX, originY, driftX, driftY, fallDistance, rotation, duration } = particle;
    const animation = piece.animate(
      [
        { transform: `translate(${originX}px, ${originY}px) rotate(0deg) scale(0.6)`, opacity: 1 },
        {
          transform: `translate(${originX + driftX}px, ${originY + driftY}px) rotate(${rotation * 0.6}deg) scale(1)`,
          opacity: 1,
          offset: 0.45,
          easing: 'ease-in',
        },
        {
          transform: `translate(${originX + driftX * 1.15}px, ${originY + driftY + fallDistance}px) rotate(${rotation}deg) scale(0.9)`,
          opacity: 0,
        },
      ],
      { duration, easing: EASING, fill: 'forwards' },
    );
    animation.onfinish = () => onFinish(particle.id);
    return () => animation.cancel();
  }, [particle, onFinish]);

  return (
    <i
      ref={pieceRef}
      className={classNames(
        'absolute top-0 left-0 block will-change-transform',
        particle.isRound ? 'rounded-full' : 'rounded-confetti',
        particle.colourClass,
      )}
      style={{
        width: particle.width,
        height: particle.height,
        marginLeft: -particle.width / 2,
        marginTop: -particle.width / 2,
        transform: `translate(${particle.originX}px, ${particle.originY}px) scale(0.6)`,
      }}
    />
  );
}

export type ConfettiBurstProps = {
  /**
   * Element to render the particles into while a modal is open. A modal dialog sits in the
   * browser's top layer, so particles have to live inside it to appear above it.
   */
  overlayContainer: HTMLElement | null;
};

/** Bursts confetti from the pointer whenever a button is pressed. Skipped for reduced motion. */
export function ConfettiBurst({ overlayContainer }: ConfettiBurstProps) {
  const [particles, setParticles] = useState<ConfettiParticle[]>([]);
  const nextIdRef = useRef(0);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const isTrigger =
        event.target instanceof Element && event.target.closest(CONFETTI_TRIGGER_SELECTOR) !== null;
      if (!isTrigger || prefersReducedMotion()) return;

      const burst = Array.from({ length: PARTICLE_COUNT }, (_, index) => {
        nextIdRef.current += 1;
        return createParticle(nextIdRef.current, index, event.clientX, event.clientY);
      });
      setParticles((current) => [...current, ...burst]);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  const removeParticle = useCallback((id: number) => {
    setParticles((current) => current.filter((particle) => particle.id !== id));
  }, []);

  const layer = (
    <div aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-40 size-0">
      {particles.map((particle) => (
        <ConfettiPiece key={particle.id} particle={particle} onFinish={removeParticle} />
      ))}
    </div>
  );

  return overlayContainer ? createPortal(layer, overlayContainer) : layer;
}
