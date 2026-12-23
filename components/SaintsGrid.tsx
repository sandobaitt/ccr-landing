'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import type { SaintInfo } from '@/types/content';
import { Modal } from './Modal';
import { SectionTitle } from './SectionTitle';
import Stack from './Stack';

interface SaintsGridProps {
  saints: SaintInfo[];
}

export function SaintsGrid({ saints }: SaintsGridProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Se conserva al cerrar, para que el contenido no desaparezca durante la salida
  const [saint, setSaint] = useState<SaintInfo | null>(null);

  const cards = useMemo(
    () =>
      [...saints].reverse().map((item) => {
        const open = () => {
          setSaint(item);
          setIsOpen(true);
        };
        return (
          <div key={item._id || item.id || item.name} className="w-full h-full relative" onClick={open}>
            {item.imageUrl && (
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover pointer-events-none select-none"
                draggable={false}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/40 to-transparent flex flex-col justify-end p-6">
              <h3 className="font-bold text-2xl text-white mb-1" style={{ textShadow: '0px 2px 4px rgba(0,0,0,0.8)' }}>
                {item.name}
              </h3>
              <p className="text-red-400 font-semibold" style={{ textShadow: '0px 1px 3px rgba(0,0,0,0.8)' }}>
                {item.title}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-zinc-300 font-medium tracking-wider uppercase">
                  Deslizá para descartar
                </span>
                {/* El click sube hasta la carta; como botón también funciona con teclado */}
                <button type="button" className="text-xs text-white bg-red-600 px-3 py-2 rounded-full font-bold shadow-lg">
                  Conocelo →
                </button>
              </div>
            </div>
          </div>
        );
      }),
    [saints]
  );

  return (
    <section className="scroll-mt-16 py-16 md:py-24 bg-transparent text-zinc-900 dark:text-zinc-100 relative overflow-clip" id="santos">
      {/* Background Decorativo - Simplificado para rendimiento en móviles (sin mix-blend ni blur masivo) */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none flex justify-center items-center">
        <div className="w-[800px] h-[800px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(220,38,38,1) 0%, rgba(220,38,38,0) 70%)' }} />
      </div>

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

        {/* Contenedor del Stack interactivo */}
        <div className="reveal flex justify-center items-center h-[500px] w-full max-w-sm mx-auto">
          <Stack cards={cards} />
        </div>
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
