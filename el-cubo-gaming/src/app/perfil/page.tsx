import type { Metadata } from 'next';
import { PerfilClient } from './perfil-client';

export const metadata: Metadata = { title: 'Mi perfil', robots: { index: false } };

export default function PerfilPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <PerfilClient />
    </div>
  );
}
