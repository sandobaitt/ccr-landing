import type { ReactNode } from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

const alignmentClasses = {
  left: 'text-left items-start',
  center: 'text-center items-center',
  right: 'text-right items-end',
};

export function SectionTitle({
  title,
  subtitle,
  children,
  align = 'center',
  className = '',
}: SectionTitleProps) {
  return (
    <div className={`flex flex-col space-y-4 mb-6 md:mb-10 ${alignmentClasses[align]} ${className}`}>
      {/* Se anima el título entero: si se mueven las letras por separado, el
          texto con degradado (bg-clip-text) deja de pintarse en Chrome. */}
      <div className="reveal-frame">
        <h2 className="reveal font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight pb-1 text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-pink-500 to-orange-500 text-balance">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-base sm:text-lg max-w-2xl text-zinc-600 dark:text-zinc-400 font-medium text-balance">
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}
