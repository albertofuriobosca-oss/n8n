'use client';

import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';

export function ContactForm() {
  const supabase = createClient();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.message.length < 10) {
      toast.error('Cuéntanos un poco más en tu mensaje.');
      return;
    }
    setSending(true);
    const { error } = await supabase.from('contact_messages').insert(form);
    setSending(false);

    if (error) {
      toast.error('No se pudo enviar el mensaje. Inténtalo de nuevo.');
      return;
    }
    toast.success('¡Mensaje enviado! Te responderemos pronto.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="cube-panel space-y-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">Nombre</label>
          <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input-cube" placeholder="Tu nombre" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">Email</label>
          <input type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="input-cube" placeholder="tu@email.com" />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">Mensaje</label>
        <textarea
          required
          minLength={10}
          rows={5}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="input-cube resize-none"
          placeholder="¿En qué podemos ayudarte?"
        />
      </div>
      <button type="submit" disabled={sending} className="btn-neon-solid w-full disabled:opacity-50">
        <Send size={16} /> {sending ? 'Enviando...' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
