import type { CSSProperties } from 'react';

/**
 * La intro sale en cada carga de la página. Este script corre antes del primer
 * pintado y deja que un toque o una tecla la salteen. No depende de React, así
 * que funciona aunque el resto del JavaScript tarde en cargar.
 */
export const introScript = `(function(){
  var root = document.documentElement;
  function skip() {
    if (!root.dataset.intro) root.dataset.intro = 'skip';
    removeEventListener('pointerdown', skip, true);
    removeEventListener('keydown', skip, true);
  }
  addEventListener('pointerdown', skip, true);
  addEventListener('keydown', skip, true);
  setTimeout(function(){
    removeEventListener('pointerdown', skip, true);
    removeEventListener('keydown', skip, true);
  }, 7000);

  // Dónde está el título del hero: ahí aterriza el nombre al terminar la intro
  function aim() {
    var stage = document.querySelector('.intro-stage'), word = document.querySelector('.intro-word'), title = document.querySelector('[data-intro-target]');
    if (!stage || !title || location.hash) return;
    var s = stage.getBoundingClientRect(), w = word.getBoundingClientRect(), t = title.getBoundingClientRect();
    var scale = parseFloat(getComputedStyle(title).fontSize) / parseFloat(getComputedStyle(stage).fontSize);
    var middle = s.top + s.height / 2;
    root.style.setProperty('--intro-scale', scale);
    root.style.setProperty('--intro-y', t.top + t.height / 2 - middle - (w.top + w.height / 2 - middle) * scale + 'px');
  }
  document.addEventListener('DOMContentLoaded', function(){
    aim();
    if (document.fonts) document.fonts.ready.then(function(){ if (performance.now() < 3500) aim(); });
  });
})();`;

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });
const from = (ms: number, x: string, y = '0') =>
  ({ '--from-x': x, '--from-y': y, animationDelay: `${ms}ms` }) as CSSProperties;

/**
 * Intro de marca: se dibuja la cruz redentorista, entran los símbolos de la Pasión
 * y la cruz se convierte en la T de CRISTO. Termina con las letras del título del
 * hero, para que una cosa lleve a la otra. Todo se mide en em, así escala junto.
 */
export function BrandLoader() {
  return (
    <div
      aria-hidden="true"
      className="intro hidden fixed inset-x-0 top-0 h-svh z-[100] items-center justify-center select-none"
    >
      <div className="intro-backdrop absolute inset-x-0 top-0 h-lvh overflow-hidden bg-ccr-primary">
        {/* Luz detrás de la cruz */}
        <div className="intro-glow absolute left-1/2 top-[50svh] size-[min(150vw,150svh)] -ml-[min(75vw,75svh)] -mt-[min(75vw,75svh)]">
          <div className="intro-rays size-full" />
        </div>
      </div>

      <div className="intro-stage relative font-poster uppercase leading-none text-[clamp(4.5rem,min(29vw,21svh),11rem)] text-zinc-900 dark:text-zinc-100">
        <div className="intro-line flex items-baseline justify-center gap-[0.1em]" style={from(2850, '0', '0.12em')}>
          <span className="text-[0.4em] tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500">
            Crecer
          </span>
          <span className="font-script normal-case text-[0.38em] -rotate-6 text-fuchsia-600 dark:text-fuchsia-400">con</span>
        </div>

        <div className="intro-word flex justify-center">
          {/* Salen de atrás de la cruz: primero las que están más cerca */}
          <span className="intro-close flex" style={{ '--close': '1' } as CSSProperties}>
            <span className="intro-letter text-rose-500" style={from(2680, '1.1em')}>C</span>
            <span className="intro-letter text-[#fe263f]" style={from(2620, '0.8em')}>R</span>
            <span className="intro-letter text-red-500" style={from(2560, '0.5em')}>I</span>
            <span className="intro-letter text-[#fc4424]" style={from(2500, '0.3em')}>S</span>
          </span>

          <span className="relative z-10 flex justify-center w-[0.7em]">
            {/* Al aterrizar en el hero, la cruz deja su lugar a la T */}
            <span className="intro-t text-[#fd541a]">T</span>
            <span className="intro-cross absolute inset-0">
              <svg
                viewBox="0 0 140 200"
                fill="currentColor"
                className="absolute left-1/2 top-1/2 h-[3.4em] w-[2.38em] -ml-[1.19em] -mt-[1.7em] overflow-visible"
              >
                {/* Símbolos de la Pasión: entran de a uno y se van juntos antes que las letras */}
                <g className="intro-symbols" stroke="currentColor">
                  {/* Monte Calvario */}
                  <path className="intro-bar intro-bar-x" style={delay(620)} d="M55 164h30" strokeWidth="4" strokeLinecap="round" />
                  <path className="intro-bar intro-bar-x" style={delay(700)} d="M46 172h48" strokeWidth="4" strokeLinecap="round" />
                  <path className="intro-bar intro-bar-x" style={delay(780)} d="M37 180h66" strokeWidth="4" strokeLinecap="round" />
                  {/* Lanza */}
                  <g className="intro-symbol" style={from(820, '-4px', '34px')}>
                    <path d="M38 158 47 92" strokeWidth="3" strokeLinecap="round" />
                    <path d="M42.5 92 49.5 74 52 93.5Z" strokeWidth="1" strokeLinejoin="round" />
                  </g>
                  {/* Caña con esponja */}
                  <g className="intro-symbol" style={from(920, '4px', '34px')}>
                    <path d="M102 158 93 91" strokeWidth="3" strokeLinecap="round" />
                    <rect x="84.5" y="76" width="15" height="14" rx="5" stroke="none" />
                  </g>
                  {/* ΙΣ y ΧΣ con sus barras */}
                  <g className="intro-symbol" style={from(1020, '-10px')} stroke="none" fontFamily="serif" fontSize="15">
                    <text x="9" y="119">ΙΣ</text>
                    <rect x="7" y="102" width="22" height="1.6" rx="0.8" />
                  </g>
                  <g className="intro-symbol" style={from(1020, '10px')} stroke="none" fontFamily="serif" fontSize="15">
                    <text x="110" y="119">ΧΣ</text>
                    <rect x="109" y="102" width="24" height="1.6" rx="0.8" />
                  </g>
                  {/* Paloma de perfil: baja planeando hacia el lado al que mira. El contorno es oscuro en los dos temas, para que se distingan las alas */}
                  <g className="intro-symbol" style={from(1120, '-22px', '-22px')} fill="white" stroke="#18181b" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
                    <g transform="translate(9 1.5) scale(0.9)">
                      <path d="M79-6C79-20 86-33 101-40 102-36 101-32 99-29 102-29 105-30 108-31 106-22 99-14 89-10Z" />
                      <path d="M109-6 101.5-10C99-15.5 91-16 87.5-11 85-7.5 81-6 75-5 65-4 56-2 48 1L27-3C28 0 29.5 2 32 4L27 8 36 9.5 34 15C43 14.5 51 12.5 57 9.5 67 16 84 14 92 5 95 1 97-3 101.5-4.5Z" />
                      <path d="M85-4C86-18 77-32 55-40 55-36 56-33 58-30.5 53-31 49-31.5 45-33 46-28 49-25 52.5-23 49-22.5 46-22.5 42-23.5 46-13 55-3 68 2 76 5 84 3 85-4Z" />
                      <circle cx="96.5" cy="-9.5" r="1.2" fill="#18181b" stroke="none" />
                    </g>
                  </g>
                </g>

                {/* Cruz redentorista */}
                <rect className="intro-bar intro-bar-y" x="61" y="23" width="18" height="136" />
                <rect className="intro-bar intro-bar-x" style={delay(330)} x="21" y="65" width="98" height="18" />
                <rect className="intro-bar intro-bar-x" style={delay(450)} x="43" y="41" width="54" height="12" />
                <g transform="rotate(-16.7 70 134)">
                  <rect className="intro-bar intro-bar-x" style={delay(400)} x="45" y="128" width="50" height="12" />
                </g>
              </svg>
            </span>
          </span>

          <span className="intro-close" style={{ '--close': '-1' } as CSSProperties}>
            <span className="intro-letter text-orange-500" style={from(2500, '-0.4em')}>O</span>
          </span>
        </div>

        <div className="intro-write w-fit mx-auto -mt-[0.2em] text-violet-600 dark:text-violet-300">
          <div className="-rotate-[5deg]">
            <span className="block px-[0.1em] font-script normal-case text-[0.58em] [-webkit-text-stroke:0.12em_var(--ccr-primary)] [paint-order:stroke_fill]">
              Redentor
            </span>
            <svg viewBox="0 0 300 26" fill="none" className="block w-full h-[0.13em] -mt-[0.06em]" preserveAspectRatio="none">
              <path d="M6 20C70 8 170 3 294 7C230 8 160 12 96 22" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div
          className="intro-tagline absolute inset-x-0 top-full mt-6 text-center font-sans normal-case text-sm sm:text-base font-semibold whitespace-nowrap text-zinc-600 dark:text-zinc-400"
          style={{ '--from-y': '8px' } as CSSProperties}
        >
          Comunidad • Espiritualidad • Servicio
        </div>
      </div>
    </div>
  );
}
