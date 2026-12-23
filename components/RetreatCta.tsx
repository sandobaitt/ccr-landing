'use client';

import { useState } from 'react';
import { Ticket } from 'lucide-react';
import { Button } from '@/components/Button';
import { InscriptionModal } from '@/components/InscriptionModal';

/** Botón de inscripción con su modal. */
export function RetreatCta({ open }: { open: boolean }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!open) {
    return (
      <Button size="lg" disabled className="w-full px-3 text-sm sm:text-base">
        <Ticket className="w-5 h-5 mr-2" />
        ¡Pronto abrimos inscripciones!
      </Button>
    );
  }

  return (
    <>
      <Button size="lg" onClick={() => setIsModalOpen(true)} className="w-full text-base">
        <Ticket className="w-5 h-5 mr-2" />
        ¡Inscribirme ahora!
      </Button>
      <InscriptionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
