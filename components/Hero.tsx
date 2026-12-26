import type { CSSProperties } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import { Button } from '@/components/Button';
import type { RetreatInfo } from '@/types/content';

interface HeroProps {
  retreatInfo: RetreatInfo;
}

const step = (i: number) => ({ '--i': i }) as CSSProperties;
const orb = (color: string, x: string, y: string, time: string) =>
  ({ '--orb': color, '--orb-x': x, '--orb-y': y, '--orb-time': time }) as CSSProperties;

export function Hero({ retreatInfo }: HeroProps) {
  return (
    <section className="relative w-full min-h-[calc(100svh-4rem)] flex flex-col items-center justify-center px-6 pt-10 pb-32 bg-transparent">
      {/* Orbes detrás del título: degradados radiales, sin filtros de blur */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50 dark:opacity-[0.15]">
        <div
          className="hero-orb absolute top-[5%] left-[-25%] sm:top-[10%] sm:left-[10%] w-[120vw] h-[120vw] sm:w-[70vw] sm:h-[70vw] max-w-[850px] max-h-[850px] rounded-full"
          style={orb('var(--color-fuchsia-300)', '80px', '-40px', '9s')}
        />
        <div
          className="hero-orb absolute top-[20%] right-[-30%] sm:right-[8%] w-[120vw] h-[120vw] sm:w-[65vw] sm:h-[65vw] max-w-[750px] max-h-[750px] rounded-full"
          style={orb('var(--color-orange-300)', '-80px', '40px', '11s')}
        />
        <div
          className="hero-orb absolute bottom-[5%] left-[-15%] sm:bottom-[8%] sm:left-[18%] w-[130vw] h-[130vw] sm:w-[75vw] sm:h-[75vw] max-w-[950px] max-h-[950px] rounded-full"
          style={orb('var(--color-rose-300)', '40px', '60px', '10s')}
        />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
        {/* Título con la composición del logo: todo se mide en em, así escala junto */}
        <h1 className="relative font-poster uppercase leading-none text-[clamp(5.5rem,min(33vw,24svh),12.5rem)]">
          {/* Aclara la marca de agua para que no compita con las letras */}
          <span
            aria-hidden="true"
            className="absolute -inset-x-[0.3em] -inset-y-[0.25em] sm:-inset-x-[0.8em] sm:-inset-y-[0.45em] -z-10 bg-[radial-gradient(closest-side,var(--ccr-primary)_50%,transparent)] opacity-80"
          />
          <span className="hero-in flex items-baseline justify-center gap-[0.1em]" style={step(0)}>
            <span className="text-[0.4em] tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500">
              Crecer
            </span>{' '}
            <span className="font-script normal-case text-[0.38em] -rotate-6 text-fuchsia-600 dark:text-fuchsia-400">con</span>
          </span>{' '}
          <span
            data-intro-target
            className="hero-in block w-fit mx-auto px-[0.03em] text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-red-500 to-orange-500"
            style={step(1)}
          >
            Cristo
          </span>{' '}
          <span className="hero-script block w-fit mx-auto -mt-[0.2em] text-violet-600 dark:text-violet-300" style={step(3)}>
            <span className="block -rotate-[5deg]">
              <span className="block px-[0.1em] font-script normal-case text-[0.58em] [-webkit-text-stroke:0.12em_var(--ccr-primary)] [paint-order:stroke_fill]">
                Redentor
              </span>
              <svg aria-hidden="true" viewBox="0 0 300 26" fill="none" className="block w-full h-[0.13em] -mt-[0.06em]" preserveAspectRatio="none">
                <path d="M6 20C70 8 170 3 294 7C230 8 160 12 96 22" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </h1>

        <p
          className="hero-in max-w-2xl text-lg sm:text-xl md:text-2xl text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium text-pretty"
          style={step(4)}
        >
          ¡Sumate a la mejor comunidad, crecer en espiritualidad y a ponerte en acción para llevar el amor de Cristo a todos lados!
        </p>

        <div
          className="hero-in flex flex-col sm:flex-row flex-wrap w-full sm:w-auto items-center justify-center gap-4 pt-6"
          style={step(5)}
        >
          {retreatInfo.open ? (
            <div className="cta-pulse rounded-full w-full sm:w-auto">
              <Button href="#retiro" size="lg" className="relative w-full sm:w-auto group text-base">
                Inscripciones abiertas
                <ChevronDown className="w-5 h-5 ml-2 group-hover:translate-y-1 transition-transform" />
              </Button>
            </div>
          ) : (
            <div title="Inscripciones próximamente" className="w-full sm:w-auto">
              <Button size="lg" disabled className="w-full sm:w-auto px-3 text-[0.9375rem] sm:text-base">
                <Calendar className="w-5 h-5 mr-2" />
                ¡Pronto abrimos inscripciones!
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
