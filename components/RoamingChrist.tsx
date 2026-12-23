'use client';

import { useEffect, useRef } from 'react';

type State = 'idle' | 'walk' | 'wave';

const WALK_SPEED = 45; // px por segundo
const LEAVE_SPEED = 80;
const FIRST_VISIT_DELAY = 2500;

const random = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Mascota que recorre la pantalla. React la monta una sola vez: el paseo lo
 * mueve la Web Animations API y los cuadros del sprite los cambia el CSS
 * (motion.css), así que no hay re-renders mientras camina.
 */
export function RoamingChrist() {
  const rootRef = useRef<HTMLDivElement>(null);
  const greetRef = useRef<() => void>(() => {});

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const sprite = el.firstElementChild as HTMLElement;
    const width = el.offsetWidth;
    const offLeft = -width - 40;
    const offRight = () => window.innerWidth + 40;
    const maxX = () => window.innerWidth - width;

    let x = offLeft;
    let walk: Animation | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const place = (to: number) => {
      x = to;
      el.style.transform = `translateX(${to}px)`;
    };
    const setState = (state: State) => {
      el.dataset.state = state;
    };
    const face = (direction: 'left' | 'right') => {
      sprite.style.transform = direction === 'left' ? 'scaleX(-1)' : '';
    };
    const later = (fn: () => void, ms: number) => {
      clearTimeout(timer);
      timer = setTimeout(fn, ms);
    };

    /** Frena donde esté y cancela lo que tuviera pendiente */
    const stop = () => {
      clearTimeout(timer);
      if (walk) {
        place(new DOMMatrixReadOnly(getComputedStyle(el).transform).m41);
        walk.onfinish = null;
        walk.cancel();
        walk = null;
      }
    };

    const walkTo = (to: number, speed: number, then: () => void) => {
      const start = x;
      setState('walk');
      face(to < start ? 'left' : 'right');
      walk = el.animate(
        [{ transform: `translateX(${start}px)` }, { transform: `translateX(${to}px)` }],
        { duration: Math.max(1, (Math.abs(to - start) / speed) * 1000), easing: 'linear' }
      );
      place(to);
      walk.onfinish = () => {
        walk = null;
        then();
      };
    };

    const next = () => {
      const isOutside = x < 0 || x > maxX();
      const dice = Math.random();

      if (isOutside) {
        const fromLeft = Math.random() > 0.5;
        place(fromLeft ? offLeft : offRight());
        const steps = random(150, 350);
        walkTo(fromLeft ? steps - width : maxX() - steps + width, WALK_SPEED, () => later(next, 200));
      } else if (dice < 0.45) {
        const steps = random(150, 350) * (Math.random() > 0.5 ? 1 : -1);
        walkTo(Math.min(maxX(), Math.max(0, x + steps)), WALK_SPEED, () => later(next, 200));
      } else if (dice < 0.9) {
        setState(dice < 0.75 ? 'idle' : 'wave');
        if (x > window.innerWidth - 100) face('left');
        else if (x < 100) face('right');
        later(next, random(2000, 5000));
      } else {
        const goRight = x > window.innerWidth / 2;
        walkTo(goRight ? offRight() : offLeft, LEAVE_SPEED, () => {
          setState('idle');
          later(next, random(5000, 10000));
        });
      }
    };

    // Con movimiento reducido se queda quieta en un costado y solo saluda
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) {
      place(16);
      setState('idle');
      greetRef.current = () => {
        setState('wave');
        later(() => setState('idle'), 3000);
      };
      return () => clearTimeout(timer);
    }

    greetRef.current = () => {
      stop();
      setState('wave');
      later(next, 3000);
    };

    // En una pestaña que no se ve no gasta nada
    const onVisibility = () => {
      stop();
      if (!document.hidden) later(next, 500);
    };

    place(offLeft);
    later(next, FIRST_VISIT_DELAY);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-state="idle"
      onClick={() => greetRef.current()}
      className="mascot fixed left-0 bottom-2 z-40 w-14 h-14 md:w-16 md:h-16 cursor-pointer drop-shadow-md"
      style={{ transform: 'translateX(-200px)' }}
    >
      <div className="w-full h-full overflow-hidden">
        <div className="mascot-sprite" />
      </div>
    </div>
  );
}
