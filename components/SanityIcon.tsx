import 'server-only';
import * as LucideIcons from 'lucide-react';
import type { LucideIcon, LucideProps } from 'lucide-react';

interface SanityIconProps extends LucideProps {
  /** Nombre del ícono de Lucide tal como se carga en Sanity (ej: "Church") */
  name: string;
  fallback: LucideIcon;
}

/**
 * Resuelve en el servidor el ícono elegido en Sanity. Así acepta cualquier
 * nombre de Lucide sin mandar la librería completa al navegador.
 * No usar desde componentes con 'use client'.
 */
export function SanityIcon({ name, fallback, ...props }: SanityIconProps) {
  const icons = LucideIcons as unknown as Record<string, LucideIcon | undefined>;
  const Icon = icons[name] ?? fallback;
  return <Icon {...props} />;
}
