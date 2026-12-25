'use client';

import { useRef, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const arrowStyles =
  'hidden md:flex absolute top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white dark:bg-zinc-900 rounded-full shadow-lg border border-zinc-200 dark:border-zinc-800 items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-ccr-accent hover:scale-105 active:scale-[0.97] transition-[scale,opacity,color] duration-200 ease-out opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100';

/** Carrusel deslizable con flechas en desktop. Las tarjetas llegan ya renderizadas. */
export function NewsCarousel({ showArrows, children }: { showArrows: boolean; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (left: number) => trackRef.current?.scrollBy({ left, behavior: 'smooth' });

  return (
    <div className="reveal-group relative mt-8 group/carousel">
      {showArrows && (
        <>
          <button type="button" onClick={() => scroll(-350)} className={`${arrowStyles} -left-4`} aria-label="Noticias anteriores">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button type="button" onClick={() => scroll(350)} className={`${arrowStyles} -right-4`} aria-label="Siguientes noticias">
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}
      <div ref={trackRef} className="relative z-10 flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 pb-8 -mx-6 px-6 hide-scrollbar">
        {children}
      </div>
    </div>
  );
}
