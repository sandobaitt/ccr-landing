'use client';

import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // El ícono lo decide el CSS (clase .dark), así no hay que esperar a React
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-[scale,color,background-color] duration-[160ms] ease-out active:scale-[0.94] shadow-sm overflow-hidden"
      aria-label="Cambiar entre modo claro y oscuro"
    >
      <Sun className="theme-icon w-5 h-5 dark:hidden" />
      <Moon className="theme-icon w-5 h-5 hidden dark:block" />
    </button>
  );
}
