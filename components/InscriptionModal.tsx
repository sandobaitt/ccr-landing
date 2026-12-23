import { Send, ClipboardList } from 'lucide-react';
import { Button } from './Button';
import { Modal } from './Modal';

interface InscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InscriptionModal({ isOpen, onClose }: InscriptionModalProps) {
  const whatsappNumber = "5493624687809";
  const message = encodeURIComponent(
    "¡Hola Mili! Quiero inscribirme al Retiro Crecer. Te paso mis datos:\n\n" +
    "- Nombre y apellido:\n" +
    "- Edad:\n" +
    "- Fecha de nacimiento:\n" +
    "- Domicilio:\n" +
    "- Mi número de celular:\n" +
    "- Celular de un familiar (y parentesco):\n" +
    "- Mi Instagram o Facebook:\n" +
    "- Nombre y celular de mi padrino/madrina (quien me invitó y ya hizo el retiro):"
  );
  
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <Modal open={isOpen} onClose={onClose} labelledBy="inscripcion-titulo">
      {/* Header */}
      <div className="relative p-6 sm:p-8 pb-4 sm:pb-6 border-b border-zinc-100 dark:border-zinc-800/50">
        <div className="flex items-center gap-3 pr-10">
          <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-900/30 text-ccr-accent flex items-center justify-center">
            <ClipboardList className="w-5 h-5" />
          </div>
          <h3 id="inscripcion-titulo" className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">
            ¡Datos de Inscripción!
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8 pt-4 sm:pt-6 overflow-y-auto">
        <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-sm sm:text-base leading-relaxed">
          Para anotarte, necesitamos que le envíes un mensaje de WhatsApp a Mili con los siguientes datos. ¡Podés copiarlos o usar el botón de abajo que ya te los deja listos para rellenar!
        </p>

        <ul className="space-y-3 mb-8">
          {[
            "Nombre y apellido",
            "Edad y Fecha de nacimiento",
            "Domicilio",
            "Tu número de celular",
            "Celular de un familiar (y de quién es)",
            "Instagram o Facebook",
            "Nombre y celular del padrino/madrina (alguien que haya hecho el crecer y te invitó)"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
              <div className="w-1.5 h-1.5 rounded-full bg-ccr-accent mt-2 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Button
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          variant="whatsapp"
          size="lg"
          className="w-full text-base"
        >
          <Send className="w-5 h-5 mr-2" />
          Enviar datos por WhatsApp
        </Button>
      </div>
    </Modal>
  );
}
