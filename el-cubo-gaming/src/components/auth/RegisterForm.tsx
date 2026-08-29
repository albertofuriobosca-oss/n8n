'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Mail, Lock, User, Phone, Gamepad2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { GoogleButton } from './GoogleButton';

export function RegisterForm() {
  const router = useRouter();
  const supabase = createClient();
  const [form, setForm] = useState({ fullName: '', nickname: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (!/^[a-zA-Z0-9_.]{3,20}$/.test(form.nickname)) {
      setError('El nickname debe tener entre 3 y 20 caracteres (letras, números, "_" o ".").');
      return;
    }

    setLoading(true);
    const { error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { full_name: form.fullName, nickname: form.nickname, phone: form.phone },
        emailRedirectTo: `${window.location.origin}/perfil`,
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message.includes('already registered') ? 'Ese email ya está registrado.' : signUpError.message);
      return;
    }

    toast.success('¡Cuenta creada! Revisa tu email para confirmarla.');
    router.push('/login');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">Nombre completo</label>
          <div className="relative">
            <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input required value={form.fullName} onChange={update('fullName')} className="input-cube pl-9" placeholder="Alex García" />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">Nickname gamer</label>
          <div className="relative">
            <Gamepad2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input required value={form.nickname} onChange={update('nickname')} className="input-cube pl-9" placeholder="ShadowAlx" />
          </div>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">Email</label>
        <div className="relative">
          <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input type="email" required value={form.email} onChange={update('email')} className="input-cube pl-9" placeholder="tu@email.com" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">Teléfono</label>
        <div className="relative">
          <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input type="tel" required value={form.phone} onChange={update('phone')} className="input-cube pl-9" placeholder="600 000 000" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">Contraseña</label>
        <div className="relative">
          <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input type="password" required minLength={6} value={form.password} onChange={update('password')} className="input-cube pl-9" placeholder="Mínimo 6 caracteres" />
        </div>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button type="submit" disabled={loading} className="btn-neon-solid w-full disabled:opacity-50">
        {loading ? 'Creando cuenta...' : 'Crear cuenta'}
      </button>

      <div className="relative py-2 text-center text-xs text-white/40">
        <span className="relative bg-cube-panel px-2">o</span>
        <div className="absolute inset-x-0 top-1/2 -z-10 h-px bg-cube-border" />
      </div>

      <GoogleButton />

      <p className="pt-2 text-center text-sm text-white/50">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="font-semibold text-cube-blueLight hover:underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}
