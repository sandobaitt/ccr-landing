'use client';

import { useRef, useState, type ReactNode } from 'react';
import { LazyMotion, MotionConfig, useMotionValue, useTransform, type PanInfo } from 'framer-motion';
import * as m from 'framer-motion/m';

const loadFeatures = () => import('@/lib/motion-features').then((mod) => mod.default);

const FLICK_SPEED = 500; // px/s: un gesto rápido alcanza aunque sea corto
const VISIBLE_CARDS = 3;
const cardSpring = { type: 'spring', stiffness: 260, damping: 24 } as const;

interface CardRotateProps {
  children: ReactNode;
  onSendToBack: () => void;
  sensitivity: number;
}

function CardRotate({ children, onSendToBack, sensitivity }: CardRotateProps) {
  const x = useMotionValue(0);
  const rotateY = useTransform(x, [-100, 100], [-60, 60]);
  // Hacia dónde sale volando la carta (0 = está en la pila)
  const [exit, setExit] = useState<-1 | 0 | 1>(0);
  const dragged = useRef(false);

  function handleDragEnd(_: unknown, { offset, velocity }: PanInfo) {
    const isFlick = Math.abs(velocity.x) > FLICK_SPEED && Math.sign(velocity.x) === Math.sign(offset.x);
    if (isFlick || Math.abs(offset.x) > sensitivity) setExit(offset.x > 0 ? 1 : -1);
  }

  return (
    <m.div
      className="absolute w-full h-full cursor-grab active:cursor-grabbing select-none touch-pan-y"
      style={{ x, rotateY }}
      drag={exit === 0 ? 'x' : false}
      dragDirectionLock
      dragSnapToOrigin
      dragElastic={0.6}
      dragConstraints={{ left: 0, right: 0 }}
      dragTransition={{ bounceStiffness: 400, bounceDamping: 28 }}
      onPointerDown={() => { dragged.current = false; }}
      onDragStart={() => { dragged.current = true; }}
      onDragEnd={handleDragEnd}
      // Soltar la carta después de arrastrarla no cuenta como click
      onClickCapture={(e) => { if (dragged.current) e.stopPropagation(); }}
      animate={exit === 0 ? { opacity: 1 } : { x: exit * 340, opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
      onAnimationComplete={() => {
        if (exit === 0) return;
        onSendToBack();
        x.set(0);
        setExit(0);
      }}
    >
      {children}
    </m.div>
  );
}

interface StackProps {
  cards: ReactNode[];
  /** Distancia en px a partir de la cual la carta se descarta */
  sensitivity?: number;
}

/** Pila de cartas que se descartan deslizando. La última del orden queda arriba. */
export default function Stack({ cards, sensitivity = 80 }: StackProps) {
  const [order, setOrder] = useState(() => cards.map((_, i) => i));

  // Si cambia la cantidad de cartas, se vuelve al orden original
  if (order.length !== cards.length) setOrder(cards.map((_, i) => i));

  const sendToBack = (id: number) => setOrder((prev) => [id, ...prev.filter((card) => card !== id)]);

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div className="relative w-full h-full" style={{ perspective: 600 }}>
          {order.map((id, index) => {
            const depth = order.length - 1 - index;
            // Solo existen en el DOM las cartas de arriba: ahorra mucha GPU en celulares
            if (depth >= VISIBLE_CARDS) return null;

            // Rotación fija por carta (no Math.random) para que servidor y cliente coincidan
            const tilt = (((id + 1) * 7) % 10) - 5;

            return (
              <CardRotate key={id} onSendToBack={() => sendToBack(id)} sensitivity={sensitivity}>
                <m.div
                  // De la tercera carta solo asoma el borde: su foto se carga cuando sube un lugar
                  className={`rounded-2xl overflow-hidden w-full h-full bg-zinc-800 border border-zinc-700/50 shadow-lg ${depth > 1 ? '[&_img]:hidden' : ''}`}
                  // Cada carta en su propia capa: al arrastrar se mueve sin volver a dibujarse
                  style={{ transformOrigin: '90% 90%', willChange: 'transform' }}
                  initial={false}
                  animate={{ rotateZ: depth * 4 + tilt, scale: 1 - (depth + 1) * 0.06 }}
                  transition={cardSpring}
                >
                  {cards[id]}
                </m.div>
              </CardRotate>
            );
          })}
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
