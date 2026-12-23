import { Church } from 'lucide-react';
import { SectionTitle } from '@/components/SectionTitle';
import { SanityIcon } from '@/components/SanityIcon';

export interface Pillar {
  _id?: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
  iconBg: string;
}

interface PillarsProps {
  pillars: Pillar[];
}

export function Pillars({ pillars }: PillarsProps) {
  return (
    <section id="pilares" className="scroll-mt-16 relative w-full py-16 md:py-24 px-6 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title="Nuestros Pilares"
          subtitle="Nuestra camino de fe se apoya en 3 columnas fundamentales:"
        />

        <div className="flex flex-col gap-6 mt-8">
          {pillars.map((pillar) => (
            <div
              key={pillar._id || pillar.title}
              className={`reveal group relative flex flex-row items-center text-left p-6 sm:p-8 rounded-3xl border-2 border-white/50 dark:border-white/5 bg-gradient-to-r ${pillar.gradient} dark:from-zinc-900 dark:via-zinc-900/90 dark:to-zinc-950 shadow-lg transition-[scale] duration-[160ms] ease-out active:scale-[0.98]`}
            >
              <div
                className={`flex-shrink-0 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${pillar.iconBg} mr-6 sm:mr-8 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 ease-out`}
              >
                <SanityIcon name={pillar.icon} fallback={Church} className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-sm" strokeWidth={2.5} />
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-black mb-2 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-pink-600 to-violet-600 dark:from-violet-400 dark:via-pink-400 dark:to-violet-400 text-balance w-fit">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
