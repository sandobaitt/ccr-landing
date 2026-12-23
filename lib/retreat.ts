import type { RetreatInfo } from '@/types/content';

/**
 * - open: inscripciones abiertas y la fecha todavía no llegó
 * - soon: hay fecha futura, pero las inscripciones están cerradas
 * - past: la fecha ya pasó (o no es válida) y falta cargar la próxima en Sanity
 */
export type RetreatStatus = 'open' | 'soon' | 'past';

export function getRetreatStatus(
  retreat: Pick<RetreatInfo, 'open' | 'targetDate'>,
  now: number = Date.now()
): RetreatStatus {
  const target = Date.parse(retreat.targetDate);
  if (Number.isNaN(target) || target <= now) return 'past';
  return retreat.open ? 'open' : 'soon';
}
