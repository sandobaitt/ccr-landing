import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';

interface ButtonBaseProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = ButtonBaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = ButtonBaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const baseStyles =
  'inline-flex items-center justify-center text-center leading-tight [&_svg]:shrink-0 font-bold rounded-full transition-[translate,scale,box-shadow,background-color,border-color,color] duration-[160ms] ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:bg-none disabled:bg-zinc-200 disabled:text-zinc-600 disabled:shadow-none dark:disabled:bg-zinc-800 dark:disabled:text-zinc-300';

const variants = {
  primary: 'bg-gradient-to-r from-red-500 to-rose-500 text-white hover:from-red-600 hover:to-rose-600 shadow-lg shadow-red-200 dark:shadow-red-950/50 hover:shadow-xl hover:shadow-red-300 dark:hover:shadow-red-950 hover:-translate-y-1 focus-visible:ring-red-600',
  secondary: 'bg-gradient-to-r from-violet-100 to-fuchsia-100 text-fuchsia-900 hover:from-violet-200 hover:to-fuchsia-200 shadow-md hover:shadow-lg hover:-translate-y-1 focus-visible:ring-fuchsia-500 border border-fuchsia-200',
  outline: 'border-2 border-zinc-200 text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 focus-visible:ring-zinc-500 hover:border-zinc-300 hover:-translate-y-1',
  whatsapp: 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200 dark:shadow-emerald-950/50 hover:-translate-y-1 focus-visible:ring-emerald-600',
  ghost: 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:ring-zinc-500 hover:scale-105',
};

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-10 py-2 px-4 text-base',
  lg: 'min-h-11 px-4 sm:px-8 py-2 text-lg',
};

/** Botón del sitio. Con `href` se renderiza como enlace, con el mismo aspecto. */
export function Button({ className = '', variant = 'primary', size = 'md', children, ...props }: ButtonProps) {
  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (props.href !== undefined) {
    return (
      <Link {...props} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button {...props} className={classes}>
      {children}
    </button>
  );
}
