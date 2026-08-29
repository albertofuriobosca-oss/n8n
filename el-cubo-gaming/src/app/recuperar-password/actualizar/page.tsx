import type { Metadata } from 'next';
import { AuthShell } from '@/components/auth/AuthShell';
import { UpdatePasswordForm } from '@/components/auth/UpdatePasswordForm';

export const metadata: Metadata = { title: 'Actualizar contraseña' };

export default function UpdatePasswordPage() {
  return (
    <AuthShell title="Nueva contraseña" subtitle="Elige una contraseña nueva para tu cuenta">
      <UpdatePasswordForm />
    </AuthShell>
  );
}
