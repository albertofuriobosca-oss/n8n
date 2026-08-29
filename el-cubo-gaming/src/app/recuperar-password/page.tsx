import type { Metadata } from 'next';
import { AuthShell } from '@/components/auth/AuthShell';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';

export const metadata: Metadata = { title: 'Recuperar contraseña' };

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Recuperar contraseña" subtitle="Te enviaremos un enlace a tu email">
      <ForgotPasswordForm />
    </AuthShell>
  );
}
