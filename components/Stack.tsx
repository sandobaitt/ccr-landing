'use client';

import { useRef, useState, type PointerEvent, type ReactNode } from 'react';

const VISIBLE_CARDS = 3;
const LOCK = 8; // px antes de decidir si el gesto es horizontal
const DISCARD = 80; // px a partir de los cuales la carta se descarta
const FLICK_SPEED = 0.5; // px/ms: un gesto rápido alcanza aunque sea corto
const REST_DELAY = 900; // ms sin tocarlas para que las cartas vuelvan a ser parte de la página
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

// Inclinación fija por carta (no al azar) para que servidor y cliente coincidan
const TILTS = [4, -3, 0, 3, -4, -1, 2];

/** La carta sigue al dedo y gira apenas, como una hoja que se da vuelta */
const dragPose = (x: number) =>
  `perspective(600px) translateX(${x}px) rotateY(${Math.max(-35, Math.min(35, x * 0.25))}deg)`;

interface Drag {
  id: number;
  startX: number;
  startY: number;
  /** Desde dónde se la agarró, por si todavía estaba volviendo a su lugar */
  from: number;
  x: number;
  time: number;
  speed: number;
  active: boolean;
}

interface StackProps {
  cards: ReactNode[];
}

/**
 * Pila de cartas que se descartan deslizando; la primera queda arriba.
 *
 * En reposo las cartas se dibujan junto con el resto de la página: al pasar
 * por la sección no le cuestan nada extra a la GPU, que es lo que trababa los
 * celulares. Recién cuando se arrastra una (data-moving, ver motion.css) pasan
 * a tener capa propia, y la pierden al rato de soltarla.
 */
export default function Stack({ cards }: StackProps) {
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [leaving, setLeaving] = useState<number[]>([]);
  const stackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const dragged = useRef(false);
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Si cambia la cantidad de cartas, se vuelve al orden original
  if (order.length !== cards.length) setOrder(cards.map((_, i) => i));

  const wake = () => {
    clearTimeout(rest.current);
    stackRef.current?.setAttribute('data-moving', '');
  };
  const settle = () => {
    clearTimeout(rest.current);
    rest.current = setTimeout(() => stackRef.current?.removeAttribute('data-moving'), REST_DELAY);
  };

  const handleDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    dragged.current = false;
    // Todavía no se toca nada: si el gesto es vertical, el navegador desplaza la página solo
    drag.current = {
      id: event.pointerId, startX: event.clientX, startY: event.clientY,
      from: 0, x: 0, time: event.timeStamp, speed: 0, active: false,
    };
  };

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || event.pointerId !== current.id) return;
    const card = event.currentTarget;
    const moved = event.clientX - current.startX;

    if (!current.active) {
      const vertical = Math.abs(event.clientY - current.startY);
      if (Math.max(Math.abs(moved), vertical) < LOCK) return;
      if (vertical > Math.abs(moved)) {
        drag.current = null;
        return;
      }
      current.active = true;
      dragged.current = true;
      wake();
      card.setPointerCapture(event.pointerId);
      current.from = new DOMMatrixReadOnly(getComputedStyle(card).transform).m41;
      card.getAnimations().forEach((animation) => animation.cancel());
      // El arrastre arranca desde acá, así la carta no pega un salto
      current.startX = event.clientX;
      current.time = event.timeStamp;
      card.style.transform = dragPose(current.from);
      return;
    }

    const x = current.from + moved;
    const elapsed = event.timeStamp - current.time;
    if (elapsed > 0) current.speed = 0.6 * ((x - current.x) / elapsed) + 0.4 * current.speed;
    current.x = x;
    current.time = event.timeStamp;
    card.style.transform = dragPose(x);
  };

  const handleEnd = (event: PointerEvent<HTMLDivElement>, id: number) => {
    const current = drag.current;
    if (!current || event.pointerId !== current.id) return;
    drag.current = null;
    if (!current.active) return;

    const card = event.currentTarget;
    const { x } = current;
    // Si frenó el dedo antes de soltar, ya no es un gesto rápido
    const speed = event.timeStamp - current.time > 80 ? 0 : current.speed;
    const isFlick = Math.abs(speed) > FLICK_SPEED && Math.sign(speed) === Math.sign(x);
    const discard = event.type !== 'pointercancel' && (isFlick || Math.abs(x) > DISCARD);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    card.style.transform = '';
    // El click llega justo después de soltar: recién entonces deja de ignorarse
    setTimeout(() => { dragged.current = false; });

    if (!discard) {
      if (!reduced) card.animate({ transform: [dragPose(x), dragPose(0)] }, { duration: 300, easing: EASE_OUT });
      settle();
      return;
    }

    const out = dragPose(Math.sign(x) * (card.offsetWidth + 60));
    const exit = card.animate(
      { transform: [dragPose(x), reduced ? dragPose(x) : out], opacity: [1, 0] },
      { duration: 240, easing: EASE_OUT, fill: 'forwards' }
    );
    // Las de abajo suben ya mismo, mientras la descartada termina de irse
    setLeaving((ids) => [...ids, id]);
    setOrder((ids) => [...ids.filter((card) => card !== id), id]);
    settle();
    exit.finished.then(() => {
      setLeaving((ids) => ids.filter((card) => card !== id));
      exit.cancel();
    }, () => {});
  };

  return (
    <div ref={stackRef} className="stack relative w-full h-full">
      {cards.map((card, id) => {
        const depth = order.indexOf(id);
        const isLeaving = leaving.includes(id);
        // Solo existen en el DOM las cartas de arriba
        if (depth >= VISIBLE_CARDS && !isLeaving) return null;

        const pose = Math.min(depth, VISIBLE_CARDS - 1);
        return (
          <div
            key={id}
            className="stack-card absolute inset-0 cursor-grab active:cursor-grabbing select-none touch-pan-y touch-pinch-zoom"
            style={{ zIndex: isLeaving ? VISIBLE_CARDS + 1 : VISIBLE_CARDS - pose }}
            onPointerDown={handleDown}
            onPointerMove={handleMove}
            onPointerUp={(event) => handleEnd(event, id)}
            onPointerCancel={(event) => handleEnd(event, id)}
            // Soltar la carta después de arrastrarla no cuenta como click
            onClickCapture={(event) => { if (dragged.current) event.stopPropagation(); }}
          >
            <div
              // De la tercera carta solo asoma el borde: su foto se descarga, pero no se dibuja
              className={`stack-face w-full h-full ${pose > 1 ? '[&_img]:invisible' : ''}`}
              style={{ transform: `rotate(${pose * 4 + TILTS[id % TILTS.length]}deg) scale(${1 - (pose + 1) * 0.06})` }}
            >
              {card}
            </div>
          </div>
        );
      })}
    </div>
  );
}
