'use client';

import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export function ForgotPasswordForm() {
  const supabase = createClient();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/recuperar-password/actualizar`,
    });

    setLoading(false);
    if (resetError) {
      setError('No se pudo enviar el email. Inténtalo de nuevo.');
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="cube-panel p-6 text-center">
        <p className="text-white/80">
          Si existe una cuenta con ese email, te hemos enviado un enlace para restablecer tu contraseña.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">Email</label>
        <div className="relative">
          <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-cube pl-9"
            placeholder="tu@email.com"
          />
        </div>
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button type="submit" disabled={loading} className="btn-neon-solid w-full disabled:opacity-50">
        {loading ? 'Enviando...' : 'Enviar enlace de recuperación'}
      </button>
    </form>
  );
}
