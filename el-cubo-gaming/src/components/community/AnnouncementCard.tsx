'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { MessageSquare, Pin, Send } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth/AuthProvider';
import { formatDate } from '@/lib/utils';
import type { Announcement, AnnouncementComment } from '@/types/database';

type CommentWithAuthor = AnnouncementComment & { author: { nickname: string } | null };

export function AnnouncementCard({ announcement }: { announcement: Announcement }) {
  const supabase = createClient();
  const { user, profile } = useAuth();
  const [comments, setComments] = useState<CommentWithAuthor[]>([]);
  const [showComments, setShowComments] = useState(false);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!showComments || announcement.id.startsWith('demo-')) return;
    supabase
      .from('announcement_comments')
      .select('*, author:profiles(nickname)')
      .eq('announcement_id', announcement.id)
      .order('created_at', { ascending: true })
      .then(({ data }) => setComments((data as unknown as CommentWithAuthor[]) ?? []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showComments]);

  const handleComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !text.trim()) return;
    setSending(true);
    const { data } = await supabase
      .from('announcement_comments')
      .insert({ announcement_id: announcement.id, user_id: user.id, body: text.trim() })
      .select('*, author:profiles(nickname)')
      .single();
    setSending(false);
    if (data) setComments((prev) => [...prev, data as unknown as CommentWithAuthor]);
    setText('');
  };

  return (
    <article className="cube-panel p-6">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-base font-black text-white">
            {announcement.is_pinned && <Pin size={14} className="text-cube-gold" />}
            {announcement.title}
          </h3>
          <p className="mt-1 text-xs text-white/40">{formatDate(announcement.created_at)}</p>
        </div>
      </div>
      <p className="mt-3 whitespace-pre-line text-sm text-white/65">{announcement.body}</p>

      <button
        onClick={() => setShowComments((v) => !v)}
        className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-cube-blueLight hover:underline"
      >
        <MessageSquare size={14} /> {showComments ? 'Ocultar comentarios' : 'Ver comentarios'}
      </button>

      {showComments && (
        <div className="mt-4 space-y-3 border-t border-cube-border pt-4">
          {comments.map((c) => (
            <div key={c.id} className="rounded-lg bg-cube-panel2 p-3 text-sm">
              <p className="font-semibold text-cube-blueLight">{c.author?.nickname ?? 'Gamer'}</p>
              <p className="text-white/70">{c.body}</p>
            </div>
          ))}
          {user ? (
            <form onSubmit={handleComment} className="flex gap-2">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={`Comenta como ${profile?.nickname ?? '...'}`}
                className="input-cube flex-1"
              />
              <button type="submit" disabled={sending} className="btn-ghost !px-3">
                <Send size={14} />
              </button>
            </form>
          ) : (
            <p className="text-xs text-white/40">Inicia sesión para comentar.</p>
          )}
        </div>
      )}
    </article>
  );
}
