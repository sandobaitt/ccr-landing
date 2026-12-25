// Generado por scripts/mascota/generar.mjs: no editar a mano.

export type Clip = {
  /** Fila de la hoja */
  row: number;
  /** -1: la escena se ve siempre mirando a la izquierda */
  face?: -1;
  /** Cuadros como [columna, milisegundos, columna, milisegundos, …] */
  intro?: number[];
  loop: number[];
  times?: number;
  outro?: number[];
};

/** Medidas de public/jesus-sprite.webp, en píxeles del dibujo */
export const SHEET = { cellW: 64, cellH: 52, cols: 12 };

const clips = {
  idle: { row: 0, loop: [0, 460, 1, 120, 2, 560, 3, 120, 0, 260, 4, 110, 0, 240] },
  look: { row: 0, loop: [0, 240, 4, 90, 5, 900, 6, 110, 5, 600, 4, 90, 0, 300] },
  smile: { row: 0, loop: [0, 200, 7, 1000, 0, 260, 1, 120, 2, 420, 3, 120] },
  walk: { row: 1, loop: [2, 100, 3, 100, 4, 100, 5, 100, 6, 100, 7, 100, 0, 100, 1, 100] },
  wave: { row: 2, intro: [0, 120, 1, 90], loop: [2, 130, 3, 170, 2, 110, 4, 170], times: 4, outro: [2, 200, 1, 90, 0, 120] },
  redeemer: { row: 3, intro: [0, 150, 1, 170, 2, 260], loop: [3, 420, 4, 420], times: 5, outro: [2, 220, 1, 150, 0, 130] },
  bless: { row: 4, face: -1, intro: [0, 160, 1, 420, 2, 130, 3, 220, 4, 200, 5, 260], loop: [6, 420, 7, 420], times: 4, outro: [8, 460, 0, 160] },
  pray: { row: 5, intro: [0, 170, 1, 240, 2, 600, 3, 900, 2, 700, 3, 400], loop: [4, 420, 5, 420, 6, 420], times: 4, outro: [7, 900, 2, 260, 1, 220, 0, 160] },
  read: { row: 6, intro: [9, 320, 0, 260], loop: [1, 900, 2, 700, 1, 700, 3, 110, 2, 800, 4, 110, 5, 110, 6, 110], times: 2, outro: [1, 500, 7, 380, 8, 380, 7, 380, 8, 380, 7, 380, 0, 260, 9, 260] },
  bread: { row: 7, intro: [7, 320, 0, 300, 1, 800, 2, 1100, 0, 260, 3, 280, 4, 460], loop: [5, 420, 6, 420], times: 4, outro: [4, 260, 7, 280] },
  guitar: { row: 8, intro: [5, 260, 0, 320], loop: [1, 240, 2, 240, 3, 240, 4, 240], times: 7, outro: [0, 320, 5, 240] },
  mate: { row: 9, intro: [9, 260, 0, 180, 1, 450, 7, 170, 8, 170, 7, 170, 8, 170, 7, 170, 8, 170, 7, 170, 8, 170], loop: [2, 420, 3, 420, 2, 420, 4, 420, 5, 800, 4, 260, 6, 900], times: 2, outro: [1, 420, 0, 180, 9, 240] },
  garden: { row: 10, intro: [11, 260, 0, 420], loop: [1, 170, 2, 170, 1, 170, 2, 170, 3, 170, 4, 170, 3, 170, 4, 170, 3, 170, 4, 170, 5, 170, 6, 170, 5, 170, 6, 170, 5, 170, 6, 170, 7, 170, 8, 170, 7, 170, 8, 170, 7, 170, 8, 170], outro: [9, 420, 10, 420, 9, 420, 10, 420, 9, 420, 10, 420, 9, 420, 10, 420, 11, 240] },
  carpenter: { row: 11, intro: [9, 260, 0, 420], loop: [1, 300, 2, 190, 3, 270, 4, 190, 5, 270, 6, 260], outro: [7, 1000, 8, 1300, 9, 240] },
  dove: { row: 12, intro: [0, 600, 1, 120, 2, 120, 3, 120, 4, 120], loop: [5, 520, 6, 420, 7, 420], times: 3, outro: [5, 420, 8, 120, 9, 120, 10, 120, 1, 160, 0, 600] },
  lamb: { row: 13, intro: [0, 420, 1, 130, 2, 260, 3, 220, 4, 420], loop: [5, 380, 6, 380, 7, 380, 8, 380], times: 3, outro: [4, 300, 3, 200, 9, 130, 10, 130, 11, 130] },
  jump: { row: 14, intro: [0, 150], loop: [1, 70, 2, 90, 3, 150, 4, 90, 5, 100, 0, 90], times: 3, outro: [6, 700] },
  sleep: { row: 15, intro: [0, 200, 1, 1000], loop: [2, 520, 3, 520, 4, 520, 5, 520], times: 3, outro: [6, 600, 7, 800, 0, 170] },
  heart: { row: 16, intro: [0, 150, 1, 320, 2, 120], loop: [3, 260, 4, 240], times: 4, outro: [2, 160, 0, 130] },
  shepherd: { row: 17, loop: [2, 100, 3, 100, 4, 100, 5, 100, 6, 100, 7, 100, 0, 100, 1, 100] },
  grazing: { row: 18, intro: [0, 300], loop: [2, 420, 3, 420, 2, 420, 3, 420, 4, 380, 5, 380, 4, 380, 5, 380], outro: [0, 500, 1, 400] },
  shoulders: { row: 19, loop: [2, 100, 3, 100, 4, 100, 5, 100, 6, 100, 7, 100, 0, 100, 1, 100] },
  water: { row: 20, loop: [2, 100, 3, 100, 4, 100, 5, 100, 6, 100, 7, 100, 0, 100, 1, 100] },
} satisfies Record<string, Clip>;

export type ClipName = keyof typeof clips;
export const CLIPS: Record<ClipName, Clip> = clips;
