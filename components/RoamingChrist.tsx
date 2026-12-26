'use client';

import { useEffect, useRef } from 'react';
import sheet from '@/public/jesus-sprite.webp';
import { CLIPS, SHEET, type ClipName } from '@/lib/mascot-clips';

/** Espera a que termine la intro */
const START_DELAY = 5400;
/** Cada medio paso son 4 cuadros y avanza 12 píxeles del dibujo: así los pies no patinan */
const STEP = 12;
const STEP_MS = 400;
/** Medio ancho de la celda: lo que ocupan los objetos hacia cada lado */
const HALF = SHEET.cellW / 2;

const ACTIVITIES: ClipName[] = [
  'wave', 'redeemer', 'bless', 'pray', 'read', 'bread', 'guitar', 'mate',
  'garden', 'carpenter', 'dove', 'lamb', 'jump', 'sleep', 'heart',
];
const BREAKS: ClipName[] = ['idle', 'look', 'smile'];
const CROSSINGS: ClipName[] = ['shepherd', 'shoulders', 'water'];
const REACTIONS: ClipName[] = ['heart', 'wave', 'jump', 'redeemer'];

/** Más de la mitad de las veces acompaña lo que se está leyendo */
const BY_SECTION: Record<string, ClipName[]> = {
  retiro: ['guitar', 'jump', 'mate'],
  pilares: ['pray', 'read', 'carpenter'],
  comunidades: ['mate', 'guitar', 'lamb'],
  santos: ['pray', 'bless', 'dove'],
  novedades: ['jump', 'guitar', 'wave'],
  evangelio: ['read', 'pray', 'redeemer'],
  ayudar: ['bread', 'carpenter', 'heart'],
  contactos: ['garden', 'wave', 'bless'],
};

const random = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const shuffle = <T,>(list: T[]) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
/** Reparte todas antes de repetir alguna */
const dealer = (list: ClipName[]) => {
  let deck: ClipName[] = [];
  return () => {
    if (!deck.length) deck = shuffle(list);
    return deck.pop()!;
  };
};

/**
 * Mascota en pixel art que pasea por la pantalla y hace distintas actividades.
 * React la monta una sola vez: cada escena es una única animación (Web
 * Animations API) que corre fuera del hilo principal, sin re-renders.
 * El dibujo y los tiempos salen de scripts/mascota/generar.mjs.
 */
export function RoamingChrist() {
  const rootRef = useRef<HTMLDivElement>(null);
  const greetRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const view = root.firstElementChild as HTMLElement;
    const strip = view.firstElementChild as HTMLElement;

    let dpr = 1;
    let px = 2; // lo que mide en pantalla un píxel del dibujo
    let x = 0; // centro del personaje
    let width = 0;
    let section = '';
    let turn = 0; // cambia cada vez que se interrumpe lo que estaba haciendo
    let frames: Animation | undefined;
    let move: Animation | undefined;

    /** Cada píxel del dibujo ocupa píxeles enteros de la pantalla: nunca se ve borroso */
    const measure = () => {
      dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      px = Math.max(1, Math.round((width < 768 ? 1.5 : 2) * dpr)) / dpr;
      root.style.setProperty('--px', `${px}px`);
    };
    const at = (center: number) => `translateX(${center - HALF * px}px)`;
    const place = (center: number) => {
      x = Math.round(center * dpr) / dpr;
      root.style.transform = at(x);
    };
    const face = (direction: number) => {
      view.style.transform = direction < 0 ? 'scaleX(-1)' : '';
    };
    const frameAt = (col: number) => `translateX(${-col * SHEET.cellW * px}px)`;
    const show = (name: ClipName, col: number) => {
      root.dataset.clip = name;
      strip.style.backgroundPositionY = `${-CLIPS[name].row * SHEET.cellH * px}px`;
      strip.style.transform = frameAt(col);
    };

    /** Reproduce una escena entera; `laps` repite solo el ciclo (para caminar) */
    const play = (name: ClipName, laps?: number) => {
      const { intro = [], loop, times = 1, outro = [] } = CLIPS[name];
      const list = laps ? loop : [...intro, ...Array.from({ length: times }, () => loop).flat(), ...outro];
      let duration = 0;
      for (let i = 1; i < list.length; i += 2) duration += list[i];
      const keyframes: Keyframe[] = [];
      let time = 0;
      for (let i = 0; i < list.length; i += 2) {
        keyframes.push({ transform: frameAt(list[i]), offset: time / duration, easing: 'step-end' });
        time += list[i + 1];
      }
      const last = list[list.length - 2];
      keyframes.push({ transform: frameAt(last), offset: 1 });

      const previous = frames;
      show(name, last);
      frames = strip.animate(keyframes, { duration, iterations: laps ?? 1 });
      previous?.cancel();
      return frames;
    };

    /** Espera a que termine, salvo que mientras tanto lo hayan interrumpido */
    const done = async (animation: Animation) => {
      const mine = turn;
      await animation.finished;
      if (mine !== turn) throw new DOMException('Interrumpido', 'AbortError');
    };
    const pause = (ms: number) => done((move = root.animate([], ms)));

    const walk = async (to: number, name: ClipName = 'walk') => {
      const steps = Math.max(2, Math.round(Math.abs(to - x) / (STEP * px)));
      const distance = steps * STEP * px;
      const from = x;
      face(to < from ? -1 : 1);
      play(name, steps / 2);
      place(to < from ? from - distance : from + distance);
      // Avanza de a un píxel de pantalla: suave y siempre nítido
      move = root.animate([{ transform: at(from) }, { transform: root.style.transform }], {
        duration: steps * STEP_MS,
        easing: `steps(${Math.round(distance * dpr)})`,
      });
      await done(move);
    };

    const act = async (name: ClipName) => {
      const room = HALF * px;
      const side = CLIPS[name].face;
      if (side && x < room) await walk(room + random(20, 80));
      if (side || x > width - room) face(-1);
      else if (x < room) face(1);
      await done(play(name));
    };

    const fromDeck = dealer(ACTIVITIES);
    const crossing = dealer(CROSSINGS);
    const reaction = dealer(REACTIONS);
    let recent: ClipName[] = [];
    const activity = () => {
      const suited = (BY_SECTION[section] ?? []).filter((name) => !recent.includes(name));
      let name = suited.length && Math.random() < 0.6 ? pick(suited) : fromDeck();
      while (recent.includes(name)) name = fromDeck();
      recent = [name, ...recent].slice(0, 4);
      return name;
    };

    const margin = () => 22 * px;
    const somewhere = () => {
      const edge = margin();
      const reach = random(90, Math.min(360, width * 0.6)) * (Math.random() < 0.5 ? -1 : 1);
      const to = x + reach < edge || x + reach > width - edge ? x - reach : x + reach;
      return Math.min(width - edge, Math.max(edge, to));
    };
    const outside = (side: number) => (side < 0 ? -(HALF + 2) * px : width + (HALF + 2) * px);

    const live = async (greeting?: ClipName) => {
      if (greeting) await act(greeting);
      for (;;) {
        if (x < margin()) await walk(width * random(0.2, 0.45));
        if (x > width - margin()) await walk(width * random(0.55, 0.8));
        for (let left = Math.round(random(3, 5)); left > 0; left--) {
          await act(activity());
          await act(pick(BREAKS));
          if (Math.random() < 0.7) await walk(somewhere());
        }
        // Se va y vuelve a cruzar como Buen Pastor, o caminando sobre el agua
        const side = x < width / 2 ? -1 : 1;
        await walk(outside(side));
        await pause(random(1500, 4000));
        const how = crossing();
        if (how === 'shepherd') {
          await walk(width * random(0.4, 0.6), how);
          await done(play('grazing'));
        }
        await walk(outside(-side), how);
        await pause(random(1500, 4000));
      }
    };

    /** Corta lo que esté haciendo y lo deja quieto donde se lo ve */
    const stop = () => {
      turn++;
      if (move?.playState === 'running') {
        place(new DOMMatrixReadOnly(getComputedStyle(root).transform).m41 + HALF * px);
      }
      move?.cancel();
      frames?.cancel();
    };
    const start = (scene: () => Promise<void>) => {
      stop();
      scene().catch((error) => {
        if (error?.name !== 'AbortError') throw error;
      });
    };

    // La hoja se descarga recién acá, así no compite con lo importante
    const load = async () => {
      const image = new Image();
      image.src = sheet.src;
      await image.decode();
      strip.style.backgroundImage = `url(${sheet.src})`;
    };

    measure();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Con movimiento reducido se queda en un costado y, al tocarlo, muestra el saludo
    if (reduced) {
      let timer: ReturnType<typeof setTimeout> | undefined;
      const rest = () => show('idle', 0);
      load().then(() => { place(HALF * px); rest(); }, () => {});
      greetRef.current = () => {
        show('wave', 2);
        clearTimeout(timer);
        timer = setTimeout(rest, 2000);
      };
      return () => clearTimeout(timer);
    }

    let ready = false;
    place(outside(-1));
    start(async () => {
      await pause(START_DELAY);
      const mine = turn;
      const loaded = await load().then(() => true, () => false);
      if (!loaded || mine !== turn) return; // sin conexión no hay mascota, y no pasa nada
      ready = true;
      await walk(width * random(0.2, 0.35));
      await live('wave');
    });
    greetRef.current = () => start(() => live(reaction()));

    // En una pestaña que no se ve no gasta nada
    const onVisibility = () => {
      if (!ready) return;
      if (document.hidden) stop();
      else start(live);
    };
    // Solo si cambió el ancho: en el celular la barra del navegador cambia el alto a cada rato
    const onResize = () => {
      if (window.innerWidth === width && window.devicePixelRatio === dpr) return;
      // Si todavía no entró solo se acomoda afuera: frenarlo cortaría la espera inicial
      if (!ready) {
        measure();
        place(outside(-1));
        return;
      }
      stop();
      measure();
      place(Math.min(x, outside(1)));
      start(live);
    };
    const eye = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting) section = entry.target.id; }),
      { rootMargin: '-50% 0px' }
    );
    document.querySelectorAll('main > section, #contactos').forEach((el) => eye.observe(el));

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);
    return () => {
      stop();
      eye.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="mascot fixed left-0 bottom-2 z-40"
      style={{
        width: `calc(${SHEET.cellW} * var(--px))`,
        height: `calc(${SHEET.cellH} * var(--px))`,
        transform: 'translateX(-200px)',
      }}
    >
      <div className="mascot-view">
        <div className="mascot-strip" style={{ width: `${SHEET.cols * 100}%` }} />
      </div>
      <div className="mascot-body" onClick={() => greetRef.current()} />
    </div>
  );
}
