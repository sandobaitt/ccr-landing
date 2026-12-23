import { Calendar, Clock, MapPin, Users, Info } from 'lucide-react';
import { SectionTitle } from '@/components/SectionTitle';
import BorderGlow from '@/components/BorderGlow/BorderGlow';
import { Countdown } from '@/components/Countdown';
import { RetreatCta } from '@/components/RetreatCta';
import type { RetreatStatus } from '@/lib/retreat';
import type { RetreatInfo } from '@/types/content';

interface NextRetreatProps {
  retreatInfo: RetreatInfo;
  status: RetreatStatus;
}

const glowColors = ['#ef4444', '#f87171', '#dc2626'];

export function NextRetreat({ retreatInfo: nextRetreat, status }: NextRetreatProps) {
  // Con la fecha vencida se oculta todo lo que hable de la edición anterior
  const isPast = status === 'past';

  const ageRange = (
    <>
      <Users className="w-5 h-5 text-ccr-accent mr-2 shrink-0" />
      <span className="font-medium">¡Si tenés entre {nextRetreat.minAge} y {nextRetreat.maxAge} años, si o si es para vos!</span>
    </>
  );

  return (
    <section id="retiro" className="scroll-mt-16 py-16 md:py-24 bg-transparent relative overflow-clip">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-950/30 via-transparent to-transparent opacity-60"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <SectionTitle
          title={isPast ? 'Próximo Retiro' : `Próximo Retiro: ${nextRetreat.name}`}
          subtitle="Animate a vivir un finde totalmente distinto. Cristo, los cordis y los jovenes te esperamos !!"
          align="center"
        />

        <div className="mt-16 flex flex-col space-y-8 w-full max-w-2xl mx-auto">
          {!isPast && (
            <div className="reveal">
              <BorderGlow
                edgeSensitivity={30}
                glowColor="0 100 50"
                backgroundColor="var(--bg-glow-card)"
                borderRadius={24}
                glowRadius={40}
                glowIntensity={0.8}
                coneSpread={25}
                colors={glowColors}
                className="w-full shadow-sm bg-white dark:bg-zinc-950"
              >
                <div className="p-8 flex flex-col items-center text-center">
                  <h3 className="text-xl font-bold mb-6 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-red-500 mr-2 shrink-0" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-orange-500">
                      Falta cada vez mas pocoooo
                    </span>
                  </h3>

                  <Countdown targetDate={nextRetreat.targetDate} />

                  <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 w-full flex items-center justify-center text-zinc-600 dark:text-zinc-400">
                    {ageRange}
                  </div>
                </div>
              </BorderGlow>
            </div>
          )}

          <div className="reveal bg-gradient-to-br from-white via-rose-50/50 to-orange-50/30 dark:from-zinc-900/80 dark:via-zinc-900/60 dark:to-zinc-900/40 rounded-3xl p-8 shadow-[0_20px_40px_rgba(244,63,94,0.1)] border border-rose-100 dark:border-rose-900/30 flex flex-col space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start">
                <Calendar className="w-5 h-5 text-ccr-accent mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-100">¿Cuándo es?</h4>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
                    {isPast ? 'Fecha a confirmar' : nextRetreat.dateDescription}
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-ccr-accent mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-100">¿Dónde?</h4>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">{nextRetreat.locationDescription}</p>
                </div>
              </div>
            </div>

            {isPast && (
              <div className="flex items-center text-sm text-zinc-600 dark:text-zinc-400">{ageRange}</div>
            )}

            <div className="flex items-start bg-ccr-pastel-lavender/50 dark:bg-violet-900/20 p-4 rounded-xl border border-ccr-pastel-lavender dark:border-violet-900/30">
              <Info className="w-5 h-5 text-ccr-accent mt-0.5 mr-3 flex-shrink-0" />
              <p className="text-sm text-zinc-700 dark:text-zinc-300">
                ¿Tenés alguna duda o querés saber más? ¡No dudes en{' '}
                <a href="#coordis" className="text-zinc-900 dark:text-zinc-100 font-bold underline decoration-ccr-accent/50 hover:decoration-ccr-accent underline-offset-4 transition-colors">
                  escribirles a los coordis
                </a>
                , te están esperando!
              </p>
            </div>

            <div className="pt-2">
              <RetreatCta open={status === 'open'} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
