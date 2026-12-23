'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';

const subscribe = (onTick: () => void) => {
  const timer = setInterval(onTick, 1000);
  return () => clearInterval(timer);
};
const getSeconds = () => Math.floor(Date.now() / 1000);
const getServerSeconds = () => null;

/** Cuenta regresiva aislada: el segundero solo actualiza estos cuatro números. */
export function Countdown({ targetDate }: { targetDate: string }) {
  const router = useRouter();
  const now = useSyncExternalStore<number | null>(subscribe, getSeconds, getServerSeconds);
  const left = now === null ? null : Math.max(0, Math.floor(Date.parse(targetDate) / 1000) - now);
  const finished = left === 0;

  // Si la página en caché quedó vieja, pide la versión sin contador
  useEffect(() => {
    if (finished) router.refresh();
  }, [finished, router]);

  const blocks = [
    { label: 'Días', value: left === null ? null : Math.floor(left / 86400) },
    { label: 'Horas', value: left === null ? null : Math.floor((left % 86400) / 3600) },
    { label: 'Min', value: left === null ? null : Math.floor((left % 3600) / 60) },
    { label: 'Seg', value: left === null ? null : left % 60 },
  ];

  return (
    <div role="timer" className="flex gap-4 sm:gap-6 justify-center">
      {blocks.map(({ label, value }) => (
        <div key={label} className="flex flex-col items-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-sky-100 to-violet-100 dark:from-sky-900/40 dark:to-violet-900/40 rounded-2xl shadow-lg border-2 border-white/60 dark:border-white/10 flex items-center justify-center text-2xl sm:text-3xl font-black tabular-nums text-violet-900 dark:text-violet-300">
            {value === null ? '··' : String(value).padStart(2, '0')}
          </div>
          <span className="text-xs sm:text-sm font-black text-violet-600 dark:text-violet-400 mt-3 uppercase tracking-widest">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
