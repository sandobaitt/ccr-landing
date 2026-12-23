'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useTheme } from 'next-themes';

// Carga dinámica sin SSR (WebGL requiere el DOM del navegador)
const CircularGallery = dynamic(
  () => import('@/components/CircularGallery/CircularGallery'),
  { ssr: false }
);

// Imágenes representativas de la comunidad (public/gallery, máx. 1200 px y sin EXIF)
const galleryItems = [
  { image: '/gallery/parroquia.webp', text: 'Parroquia' },
  { image: '/gallery/retiro.webp', text: 'Retiro Espiritual' },
  { image: '/gallery/comis.webp', text: 'Comisiones PRE-CRE-POST' },
  { image: '/gallery/salida-solidaria.webp', text: 'Salida Solidaria' },
  { image: '/gallery/mision.webp', text: 'Misión' },
  { image: '/gallery/campamento.webp', text: 'Campamento' },
];

const DESKTOP = '(min-width: 768px)';
const subscribeDesktop = (onChange: () => void) => {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

/** Galería WebGL en desktop; en celulares, carrusel táctil nativo. */
export function CommunityGallery() {
  const slotRef = useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = useState(false);
  const { resolvedTheme } = useTheme();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false
  );

  // Las fotos y el WebGL se piden recién cuando la sección está por aparecer
  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(slot);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={slotRef} className="hidden md:block relative w-full h-[600px] mt-2 mb-12">
        {isDesktop && isNear && (
          <CircularGallery
            items={galleryItems}
            bend={3}
            textColor={resolvedTheme === 'dark' ? '#ffffff' : '#1f2937'}
            borderRadius={0.05}
            scrollEase={0.03}
            font={`bold 24px ${getComputedStyle(document.body).fontFamily}`}
            fontUrl=""
          />
        )}
      </div>

      <ul
        aria-label="Fotos de la comunidad"
        className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 pb-4 mb-8 hide-scrollbar"
      >
        {galleryItems.map(({ image, text }) => (
          <li key={image} className="relative shrink-0 snap-center w-[78vw] max-w-[320px] aspect-[4/5] rounded-3xl overflow-hidden shadow-md bg-zinc-200 dark:bg-zinc-800">
            <Image src={image} alt={text} fill sizes="(max-width: 420px) 78vw, 320px" className="object-cover" draggable={false} />
            <span className="absolute inset-x-0 bottom-0 p-5 pt-16 bg-gradient-to-t from-black/75 to-transparent text-white text-lg font-bold">
              {text}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
