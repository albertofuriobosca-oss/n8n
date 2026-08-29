'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { GoogleButton } from './GoogleButton';

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);
    if (signInError) {
      setError('Email o contraseña incorrectos.');
      return;
    }

    toast.success('¡Bienvenido de nuevo!');
    router.push(searchParams.get('redirect') ?? '/perfil');
    router.refresh();
  };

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

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">Contraseña</label>
        <div className="relative">
          <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-cube pl-9"
            placeholder="••••••••"
          />
        </div>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex justify-end">
        <Link href="/recuperar-password" className="text-xs font-semibold text-cube-blueLight hover:underline">
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <button type="submit" disabled={loading} className="btn-neon-solid w-full disabled:opacity-50">
        {loading ? 'Entrando...' : 'Iniciar sesión'}
      </button>

      <div className="relative py-2 text-center text-xs text-white/40">
        <span className="relative bg-cube-panel px-2">o</span>
        <div className="absolute inset-x-0 top-1/2 -z-10 h-px bg-cube-border" />
      </div>

      <GoogleButton />

      <p className="pt-2 text-center text-sm text-white/50">
        ¿No tienes cuenta?{' '}
        <Link href="/registro" className="font-semibold text-cube-blueLight hover:underline">
          Regístrate
        </Link>
      </p>
    </form>
  );
}
