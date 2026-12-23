import type { CSSProperties } from 'react';

/**
 * Corre antes del primer pintado: decide si toca mostrar la intro (una vez por
 * sesión) y deja que un toque o una tecla la salteen. No depende de React, así
 * que la intro termina a tiempo aunque el JavaScript tarde en cargar.
 */
export const introScript = `(function(){
  var root = document.documentElement;
  try {
    if (sessionStorage.getItem('ccr-intro')) { root.dataset.intro = 'seen'; return; }
    sessionStorage.setItem('ccr-intro', '1');
  } catch (e) {}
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
  }, 4000);
})();`;

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });
const from = (x: string, y: string) => ({ '--from-x': x, '--from-y': y }) as CSSProperties;

/** Intro de marca: la cruz redentorista se convierte en la T de CRISTO. */
export function BrandLoader() {
  return (
    <div
      aria-hidden="true"
      className="intro hidden fixed inset-0 z-[100] flex-col items-center justify-center bg-ccr-primary select-none overflow-hidden"
    >
      <div className="relative flex flex-col items-center justify-center w-full max-w-xl px-4 mx-auto">
        <div
          className="intro-line font-display text-sm sm:text-base md:text-lg font-bold tracking-[0.3em] text-zinc-600 dark:text-zinc-400 mb-2 sm:mb-4 uppercase"
          style={{ ...from('0', '10px'), ...delay(800) }}
        >
          Crecer con
        </div>

        <div className="intro-word font-display flex items-center justify-center max-w-full text-4xl sm:text-5xl md:text-[56px] font-black tracking-widest leading-none text-zinc-900 dark:text-zinc-100">
          <span className="intro-letters z-20" style={from('-20px', '0')}>CRIS</span>

          <div className="intro-cross relative z-10 flex justify-center items-center w-12 sm:w-16 h-32 sm:h-40 mx-1 sm:mx-2">
            <svg
              width="140"
              height="200"
              viewBox="0 0 140 200"
              fill="none"
              className="overflow-visible absolute shrink-0"
            >
              {/* Símbolos de la Pasión: aparecen y se van antes que las letras */}
              <g className="intro-symbols" stroke="currentColor" fill="currentColor">
                {/* Paloma */}
                <path d="M 70 8 C 60 8, 52 12, 50 17 C 48 12, 52 6, 60 5 C 66 4, 72 6, 76 10 C 82 8, 90 8, 96 12 C 88 10, 82 12, 78 16 C 76 12, 73 9, 70 8 Z" strokeWidth="1" strokeLinejoin="round" />
                <circle cx="50" cy="16" r="5" stroke="none" />
                <path d="M 44 16 L 40 17 L 44 18 Z" stroke="none" />
                <path d="M 58 10 C 64 2, 80 0, 95 4 C 82 3, 70 6, 65 12 Z" strokeWidth="0.5" />
                <path d="M 76 16 L 84 10 L 82 16 L 88 12 L 84 18 Z" stroke="none" />
                {/* Lanza */}
                <path d="M 40 165 L 48 90" strokeWidth="3" strokeLinecap="round" />
                <path d="M 43 90 L 50 74 L 53 91 Z" strokeWidth="1" strokeLinejoin="round" />
                {/* Caña con esponja */}
                <path d="M 100 165 L 92 90" strokeWidth="3" strokeLinecap="round" />
                <rect x="84" y="76" width="16" height="14" rx="3" fill="none" strokeWidth="2.5" />
                {/* ΙΣ y ΧΣ con sus barras */}
                <text x="8" y="118" fontSize="14" fontFamily="serif" fontWeight="400" letterSpacing="0" stroke="none">ΙΣ</text>
                <path d="M 6 103 L 28 103" strokeWidth="1.5" strokeLinecap="round" />
                <text x="104" y="118" fontSize="14" fontFamily="serif" fontWeight="400" letterSpacing="0" stroke="none">ΧΣ</text>
                <path d="M 102 103 L 126 103" strokeWidth="1.5" strokeLinecap="round" />
                {/* Monte Calvario */}
                <path d="M 38 178 L 102 178 M 46 170 L 94 170 M 55 162 L 85 162" strokeWidth="4" strokeLinecap="round" />
              </g>

              {/* Cruz redentorista */}
              <g fill="currentColor">
                <rect className="intro-bar intro-bar-y" x="63" y="23" width="14" height="144" />
                <rect className="intro-bar intro-bar-x" style={delay(180)} x="21" y="68" width="98" height="14" />
                <rect className="intro-bar intro-bar-x" style={delay(240)} x="41.5" y="42.5" width="57" height="9" />
                <g transform="rotate(-16.7 70 144)">
                  <rect className="intro-bar intro-bar-x" style={delay(120)} x="44" y="139" width="52" height="10" />
                </g>
              </g>
            </svg>
          </div>

          <span className="intro-letters z-20" style={from('20px', '0')}>O</span>
        </div>

        <div
          className="intro-line font-display text-lg sm:text-xl md:text-2xl font-bold tracking-[0.4em] sm:tracking-[0.5em] text-red-600 mt-0 sm:mt-2 text-center uppercase ml-2"
          style={{ ...from('0', '-10px'), ...delay(800) }}
        >
          Redentor
        </div>

        <div
          className="intro-line absolute bottom-[-50px] sm:bottom-[-60px] text-[10px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.3em] text-zinc-500 text-center uppercase w-full"
          style={delay(880)}
        >
          Comunidad • Espiritualidad • Servicio
        </div>
      </div>
    </div>
  );
}
