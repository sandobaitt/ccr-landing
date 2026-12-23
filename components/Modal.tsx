'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** id del título, para que los lectores de pantalla lo anuncien */
  labelledBy: string;
  className?: string;
  children: ReactNode;
}

/**
 * Modal del sitio sobre <dialog>: el navegador se encarga de Escape, de retener
 * el foco adentro y de devolverlo al cerrar. La animación está en motion.css.
 */
export function Modal({ open, onClose, labelledBy, className = 'max-w-lg', children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClose={onClose}
      // El contenido tapa todo el <dialog>: si el click cae en él, fue en el fondo
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`modal m-auto w-[calc(100%-2rem)] ${className} max-h-[90dvh] p-0 rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-foreground shadow-2xl`}
    >
      <div className="relative flex flex-col max-h-[90dvh]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
