import type { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FaqAccordion } from '@/components/faq/FaqAccordion';

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description: 'Resolvemos tus dudas sobre reservas, precios, recompensas y torneos en El Cubo Gaming, Alzira.',
};

const FAQS = [
  {
    question: '¿Cómo reservo un puesto gaming?',
    answer: 'Desde la sección "Reservas" eliges zona (PRO, PS5 o Racing), fecha, hora y duración, y confirmas tu puesto en segundos. Necesitas tener una cuenta creada.',
  },
  {
    question: '¿Puedo cancelar o cambiar mi reserva?',
    answer: 'Sí, desde tu perfil o la propia página de reservas puedes cancelar cualquier reserva activa antes de la hora de inicio.',
  },
  {
    question: '¿Qué son los Cubitos?',
    answer: 'Son los puntos de nuestro programa de fidelización. Ganas Cubitos y XP jugando, y puedes canjearlos por horas gratis, sesiones de PS5, bebidas y más.',
  },
  {
    question: '¿Cada cuánto consigo una hora gratis?',
    answer: 'Automáticamente, cada 5 reservas confirmadas te llevas 1 hora gratis en la Zona PRO.',
  },
  {
    question: '¿Cómo me inscribo a un torneo?',
    answer: 'Entra en "Torneos", elige el torneo que te interese y pulsa "Inscribirme". Recuerda iniciar sesión primero.',
  },
  {
    question: '¿Qué métodos de pago aceptáis?',
    answer: 'Tarjeta, Bizum y PayPal online, además de pago en efectivo o tarjeta directamente en el local.',
  },
  {
    question: '¿Necesito llevar mi propio mando o volante?',
    answer: 'No, todos nuestros puestos incluyen periféricos de alta gama. En Zona PS5 también puedes venir con amigos y compartir mandos.',
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Ayuda" title="Preguntas frecuentes" />
      <FaqAccordion items={FAQS} />
    </div>
  );
}
