import { BookOpen } from 'lucide-react';
import type { GospelData } from '@/lib/gospel';

interface DailyGospelProps {
  gospel: GospelData;
}

export function DailyGospel({ gospel }: DailyGospelProps) {
  return (
    <section id="evangelio" className="scroll-mt-16 pt-16 pb-8 md:py-16 bg-transparent relative overflow-clip">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div
          className="reveal relative bg-gradient-to-br from-white/90 to-white/75 dark:from-zinc-900/90 dark:to-zinc-950/90 border border-white/40 dark:border-zinc-800/50 rounded-3xl p-8 sm:p-12 shadow-[0_8px_32px_rgba(0,0,0,0.05)] text-center group overflow-hidden"
        >
          {/* Fondo decorativo: degradados radiales, sin filtros de blur */}
          <div className="absolute -top-32 -right-32 w-72 h-72 bg-[radial-gradient(closest-side,var(--color-ccr-pastel-lavender),transparent)] dark:bg-[radial-gradient(closest-side,var(--color-violet-900),transparent)] opacity-15 group-hover:opacity-30 transition-opacity duration-700"></div>
          <div className="absolute -bottom-32 -left-32 w-72 h-72 bg-[radial-gradient(closest-side,var(--color-ccr-pastel-rose),transparent)] dark:bg-[radial-gradient(closest-side,var(--color-rose-900),transparent)] opacity-15 group-hover:opacity-30 transition-opacity duration-700"></div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="w-12 h-12 bg-white/50 dark:bg-zinc-800/50 rounded-2xl flex items-center justify-center mb-6 shadow-sm text-ccr-accent dark:text-rose-400 border border-white/50 dark:border-zinc-700/50">
              <BookOpen className="w-6 h-6" />
            </div>
            
            <h3 className="text-sm font-bold text-ccr-accent dark:text-rose-400 tracking-widest uppercase mb-4">
              Evangelio del Día
            </h3>

            <p className="text-lg sm:text-xl md:text-2xl font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed text-balance mb-6 max-h-96 overflow-y-auto custom-scrollbar pr-2">
              {gospel.text}
            </p>
            
            <div className="flex items-center space-x-3 mt-4">
              <div className="h-px w-8 bg-zinc-300 dark:bg-zinc-700"></div>
              <span className="font-bold text-zinc-600 dark:text-zinc-400 tracking-wide uppercase text-sm">
                {gospel.reference}
              </span>
              <div className="h-px w-8 bg-zinc-300 dark:bg-zinc-700"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
