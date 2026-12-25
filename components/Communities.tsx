import type { CSSProperties, ElementType } from 'react';
import { UserPlus, Flame, Users, Clock, Music, CalendarDays, HeartHandshake, BookOpenText, Church, Megaphone, Palette, Coffee, Tent } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import type { CommunityInfo } from '@/types/content';

const iconMap: Record<string, ElementType> = {
  Music,
  CalendarDays,
  HeartHandshake,
  BookOpenText,
  Church,
  Megaphone,
  Palette,
  Users,
  Coffee,
  Tent,
};

const stages = [
  {
    title: 'Pre-Crecer',
    description: '¡El primer llamado! Nos preparamos a full y salimos a buscar a mas jóvenes para invitarlos a vivir algo único',
    icon: UserPlus,
    color: 'text-zinc-700 dark:text-zinc-200',
    bg: 'bg-ccr-pastel-mint dark:bg-emerald-900/40'
  },
  {
    title: 'Crecer',
    description: 'Tres días para desconectarte de todo y conectarte en serio con Cristo y con vos. Que el Crecer te sorprenda...',
    icon: Flame,
    color: 'text-ccr-accent dark:text-rose-400',
    bg: 'bg-ccr-pastel-rose dark:bg-rose-900/40'
  },
  {
    title: 'Post-Crecer',
    description: 'El famoso cuarto dia. Seguimos yendo a la parro para seguir formándonos, sirviendo y creciendo en grupo',
    icon: Users,
    color: 'text-zinc-800 dark:text-zinc-200',
    bg: 'bg-ccr-pastel-blue dark:bg-sky-900/40'
  }
];

const step = (i: number) => ({ '--i': i }) as CSSProperties;

interface CommunitiesProps {
  communities: CommunityInfo[];
}

export function Communities({ communities }: CommunitiesProps) {
  return (
    <section id="comunidades" className="scroll-mt-16 py-16 md:py-24 bg-transparent relative overflow-clip">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionTitle
          title="El Camino CCR"
          subtitle="De esta manera vivimos y compartimos nuestra fe, PASO a PASO"
        />

        {/* Etapas del Retiro (Timeline) */}
        <div className="reveal-group mt-16 relative w-full">
          <ol className="relative z-10 flex md:grid md:grid-cols-3 items-start gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory py-8 px-4 md:px-0 -mx-4 md:mx-0 hide-scrollbar">
            {stages.map((stage, idx) => (
              <li
                key={stage.title}
                className="relative flex flex-col items-center text-center w-[280px] md:w-auto shrink-0 snap-center"
              >
                {/* Tramo que une este paso con el siguiente (gap-6 = 1.5rem, círculo = 5rem) */}
                {idx < stages.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="path-line absolute top-[2.375rem] left-[calc(50%+2.5rem)] w-[calc(100%+1.5rem-5rem)] h-1 origin-left rounded-full bg-gradient-to-r from-rose-300 to-orange-300 dark:from-rose-800 dark:to-orange-800"
                    style={step(idx)}
                  />
                )}
                <div
                  className={`reveal-item w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-md border-4 border-white dark:border-zinc-900/50 ${stage.bg} ${stage.color}`}
                  style={step(idx)}
                >
                  <stage.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-orange-500 mb-3 text-balance">{stage.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed px-4 max-w-[300px]">{stage.description}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Áreas de Perseverancia */}
        <div className="mt-24 pt-8">
          <SectionTitle title="Comunidades de Perseverancia">
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-balance">
              Despues del Crecer la variedad de espacios para compartir son tremendos. Siempre abiertos a todo tipo de talentos y ganas de perseverar. Siempre hay lugar para uno mas...
            </p>
          </SectionTitle>

          <div className="reveal-group">
            <div className="relative z-10 flex flex-row md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-8 md:pb-0 px-4 -mx-4 md:px-0 md:mx-0 hide-scrollbar">
              {communities.map((comm, idx) => {
                const Icon = iconMap[comm.icon] || Users;
                return (
                  <div
                    key={comm._id || comm.name}
                    style={step(Math.min(idx, 4))}
                    className="reveal-item bg-gradient-to-br from-white to-rose-50 dark:from-zinc-900 dark:to-zinc-900 border-2 border-white/50 dark:border-zinc-800 rounded-3xl p-6 shadow-md transition-[scale] duration-[160ms] ease-out active:scale-[0.98] group w-[80vw] max-w-[300px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink-1"
                  >
                    <div className="flex flex-col h-full">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-200 to-orange-200 dark:from-rose-900/40 dark:to-orange-900/40 text-rose-700 dark:text-rose-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 ease-out">
                        <Icon className="w-7 h-7 drop-shadow-sm" />
                      </div>
                      <h4 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 via-orange-500 to-fuchsia-600 dark:from-fuchsia-400 dark:via-orange-400 dark:to-fuchsia-400 mb-2 text-balance">
                        {comm.name}
                      </h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed line-clamp-3">
                        {comm.description}
                      </p>
                      <div className="flex items-center text-xs font-semibold text-zinc-500 uppercase tracking-wider mt-auto">
                        <Clock className="w-4 h-4 mr-2 shrink-0" />
                        {comm.meetings}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="reveal mt-12 text-center">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
              ¡Y esto es solo el comienzo!
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto text-balance">
              Siempre estamos armando espacios nuevos en la parroquia para que encuentres tu lugar y pongas tus dones en acción.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
