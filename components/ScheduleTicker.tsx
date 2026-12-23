import type { CSSProperties } from 'react';
import { Flame } from 'lucide-react';
import { SanityIcon } from '@/components/SanityIcon';

export interface ScheduleItemData {
  _id?: string;
  text: string;
  icon: string;
  color: 'rose' | 'orange' | 'violet' | 'blue' | 'emerald';
}

interface ScheduleTickerProps {
  scheduleItems: ScheduleItemData[];
}

const colorClasses = {
  rose: { icon: 'text-rose-500 dark:text-rose-400', text: 'text-rose-600 dark:text-rose-300' },
  orange: { icon: 'text-orange-500 dark:text-orange-400', text: 'text-orange-600 dark:text-orange-300' },
  violet: { icon: 'text-violet-500 dark:text-violet-400', text: 'text-violet-600 dark:text-violet-300' },
  blue: { icon: 'text-blue-500 dark:text-blue-400', text: 'text-blue-600 dark:text-blue-300' },
  emerald: { icon: 'text-emerald-500 dark:text-emerald-400', text: 'text-emerald-600 dark:text-emerald-300' },
};

const SPEED = 40; // px por segundo
const MIN_WIDTH = 2600; // ancho que debe cubrir cada mitad de la cinta

/**
 * Cinta de horarios en CSS: dos mitades idénticas que se corren un 50 %, así el
 * empalme no se nota. Se pausa con el mouse encima o con foco del teclado.
 */
export function ScheduleTicker({ scheduleItems }: ScheduleTickerProps) {
  // Si no hay horarios cargados, no renderizamos nada para no romper el layout
  if (!scheduleItems || scheduleItems.length === 0) {
    return null;
  }

  // Ancho aproximado de una vuelta: letra de 24 px (≈13 px por carácter) + ícono y márgenes
  const lapWidth = scheduleItems.reduce((total, item) => total + item.text.length * 13 + 96, 0);
  const laps = Math.max(1, Math.ceil(MIN_WIDTH / lapWidth));
  const time = Math.round((lapWidth * laps) / SPEED);

  const renderLap = (lap: number) => (
    <ul key={lap} className="flex shrink-0 items-center" aria-hidden={lap > 0}>
      {scheduleItems.map((item) => {
        const color = colorClasses[item.color] ?? colorClasses.orange;
        return (
          <li key={item._id || item.text} className="flex shrink-0 items-center gap-2 px-4 py-1.5 mr-10 text-2xl leading-none font-bold whitespace-nowrap">
            <SanityIcon name={item.icon} fallback={Flame} className={`w-4 h-4 ${color.icon}`} />
            <span className={color.text}>{item.text}</span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div
      role="region"
      aria-label="Horarios de la parroquia"
      tabIndex={0}
      className="marquee w-full bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md relative z-50 overflow-hidden border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="marquee-track flex w-max" style={{ '--marquee-time': `${time}s` } as CSSProperties}>
        {Array.from({ length: laps * 2 }, (_, lap) => renderLap(lap))}
      </div>
    </div>
  );
}
