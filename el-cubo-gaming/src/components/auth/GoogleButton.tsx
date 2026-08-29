'use client';

import { createClient } from '@/lib/supabase/client';

export function GoogleButton() {
  const supabase = createClient();

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/perfil` },
    });
  };

  return (
    <button
      type="button"
      onClick={handleGoogle}
      className="btn-ghost w-full"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.15-4.53H2.18v2.85A11 11 0 0012 23z" fill="#34A853" />
        <path d="M5.85 14.1a6.6 6.6 0 010-4.2V7.05H2.18a11 11 0 000 9.9l3.67-2.85z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 002.18 7.05l3.67 2.85C6.71 7.3 9.14 5.38 12 5.38z" fill="#EA4335" />
      </svg>
      Continuar con Google
    </button>
  );
}
