import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Calendar, Tag } from 'lucide-react';
import { SectionTitle } from '@/components/SectionTitle';
import { CommunityGallery } from '@/components/CommunityGallery';
import { NewsCarousel } from '@/components/NewsCarousel';
import type { NewsItem } from '@/types/content';

function formatDate(isoDate: string): string {
  const date = new Date(isoDate + 'T12:00:00');
  return date.toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

interface NewsGridProps {
  newsItems: NewsItem[];
}

export function NewsGrid({ newsItems }: NewsGridProps) {
  return (
    <section id="novedades" className="scroll-mt-16 relative w-full py-16 md:py-24 px-6 bg-transparent overflow-clip">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title="Novedades"
          subtitle="¡No te pierdas de nada! Enterate de todos nuestros retiros, recorridas y eventos."
        />

        <CommunityGallery />

        {/* Tarjetas de novedades (Carrusel deslizable) */}
        <NewsCarousel showArrows={newsItems.length > 3}>
          {newsItems.map((item, i) => (
            <article
              key={item._id || item.id || item.title}
              style={{ '--i': Math.min(i, 4) } as CSSProperties}
              className={`reveal-item group relative flex flex-col justify-between p-6 rounded-3xl border-2 border-white/50 dark:border-zinc-800 shadow-md transition-[scale] duration-[160ms] ease-out active:scale-[0.98] w-[280px] shrink-0 snap-center sm:w-[320px] overflow-hidden ${item.imageUrl ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white' : 'bg-gradient-to-r from-zinc-100 via-stone-200 to-zinc-100 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900'
                }`}
            >
              {/* Imagen de fondo condicional */}
              {item.imageUrl && (
                <div className="absolute inset-0 z-0">
                  <Image
                    src={item.imageUrl}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 128px, 320px"
                    className="object-cover opacity-30 dark:opacity-50 group-hover:opacity-40 dark:group-hover:opacity-60 transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/50 to-white/20 dark:from-black/90 dark:via-black/50 dark:to-black/20" />
                </div>
              )}

              <div className="flex flex-col h-full relative z-10">
                {/* Etiqueta de categoría */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-sm ${item.imageUrl ? 'bg-white/70 dark:bg-black/50 text-zinc-900 dark:text-white border border-zinc-200/50 dark:border-white/20' : 'bg-white/60 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300'
                    }`}>
                    <Tag className="w-3.5 h-3.5" />
                    {item.category}
                  </span>
                </div>

                <h3 className={`text-xl font-black mb-2 tracking-tight ${item.imageUrl
                  ? 'text-zinc-900 dark:text-white drop-shadow-sm'
                  : 'text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-pink-600 to-violet-600 dark:from-violet-400 dark:via-pink-400 dark:to-violet-400'
                  }`}>
                  {item.title}
                </h3>
                <p className={`text-sm leading-relaxed mb-4 flex-1 ${item.imageUrl ? 'text-zinc-800 dark:text-zinc-200' : 'text-zinc-600 dark:text-zinc-400'
                  }`}>
                  {item.summary}
                </p>

                {/* Fecha */}
                <div className={`flex items-center gap-2 text-xs font-medium pt-3 border-t ${item.imageUrl ? 'text-zinc-600 dark:text-zinc-300 border-zinc-300 dark:border-white/20' : 'text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800'
                  }`}>
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(item.date)}
                </div>
              </div>
            </article>
          ))}
        </NewsCarousel>

        {/* Indicador visual de scroll solo en móviles */}
        {newsItems.length > 2 && (
          <p className="-mt-6 text-center md:hidden text-[10px] uppercase tracking-widest font-bold text-zinc-500 dark:text-zinc-300">
            ← Deslizá para ver más →
          </p>
        )}
      </div>
    </section>
  );
}
