'use client';

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';
import type { SaintInfo } from '@/types/content';
import { Modal } from './Modal';
import { SectionTitle } from './SectionTitle';

interface SaintsGridProps {
  saints: SaintInfo[];
}

export function SaintsGrid({ saints }: SaintsGridProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Se conserva al cerrar, para que el contenido no desaparezca durante la salida
  const [saint, setSaint] = useState<SaintInfo | null>(null);

  const open = (item: SaintInfo) => {
    setSaint(item);
    setIsOpen(true);
  };

  return (
    <section className="scroll-mt-16 py-16 md:py-24 bg-[radial-gradient(circle_at_center,rgb(220_38_38/0.1),transparent_280px)] md:bg-[radial-gradient(circle_at_center,rgb(220_38_38/0.1),transparent_400px)] text-zinc-900 dark:text-zinc-100 relative overflow-clip" id="santos">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <SectionTitle
            title="Nuestras Raíces"
            subtitle="Santos Redentoristas"
          />
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mt-4">
            Nuestra espiritualidad y servicio se inspiran en la vida de los grandes santos redentoristas. ¡Conocé a los referentes que nos marcan el camino!
          </p>
        </div>

        {/* Grilla fija, a propósito: la pila de cartas deslizables trababa los celulares.
            El primero va destacado; con siete santos cierra justo en 2 y en 5 columnas. */}
        <ul className="reveal-group mx-auto grid max-w-sm grid-cols-2 gap-3 sm:max-w-xl md:max-w-5xl md:grid-cols-5 md:gap-4">
          {saints.map((item, i) => {
            const featured = i === 0;
            return (
              <li
                key={item._id || item.id || item.name}
                className={`reveal-item ${featured ? 'col-span-2 md:row-span-2' : ''}`}
                style={{ '--i': Math.min(i, 4) } as CSSProperties}
              >
                <button
                  type="button"
                  onClick={() => open(item)}
                  className={`group relative block w-full overflow-hidden rounded-2xl bg-zinc-800 text-left cursor-pointer transition-[scale] duration-[160ms] ease-out active:scale-[0.98] ${featured ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-[3/4]'}`}
                >
                  {item.imageUrl && (
                    <Image
                      src={item.imageUrl}
                      alt=""
                      fill
                      sizes={featured ? '(max-width: 767px) 213px, 400px' : '(max-width: 767px) 128px, 200px'}
                      className="object-cover object-top"
                    />
                  )}
                  <span className={`absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-zinc-950 via-zinc-950/80 via-55% to-transparent ${featured ? 'p-5 pt-24' : 'p-3 pt-16'}`}>
                    <span className={`font-bold leading-tight text-white ${featured ? 'text-2xl' : 'text-base md:text-sm lg:text-base'}`}>
                      {item.name}
                    </span>
                    {featured && <span className="mt-1 font-semibold text-red-400">{item.title}</span>}
                    <span className="mt-1.5 text-xs font-bold text-red-300 group-hover:text-white transition-colors">
                      Conocelo →
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <Modal open={isOpen} onClose={() => setIsOpen(false)} labelledBy="santo-nombre" className="max-w-2xl">
        {saint && (
            <div className="p-6 sm:p-10 overflow-y-auto custom-scrollbar">
              <div className="mb-8">
                <h2 id="santo-nombre" className="font-display pr-10 text-3xl font-black text-zinc-900 dark:text-zinc-100 mb-2">
                  {saint.name}
                </h2>
                <p className="text-red-500 font-bold uppercase tracking-wider text-sm">
                  {saint.title}
                </p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-zinc-900 dark:text-zinc-100 font-semibold mb-2 flex items-center">
                    <span className="w-8 h-[2px] bg-red-600 mr-3"></span>
                    ¿Quién fue?
                  </h4>
                  <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm sm:text-base">
                    {saint.fullBiography}
                  </p>
                </div>
                
                <div className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                  <h4 className="text-zinc-900 dark:text-zinc-100 font-semibold mb-2 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-red-600 mr-3"></span>
                    Su huella en el CCR
                  </h4>
                  <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm sm:text-base">
                    {saint.connectionToCharism}
                  </p>
                </div>
              </div>
            </div>
        )}
      </Modal>
    </section>
  );
}
