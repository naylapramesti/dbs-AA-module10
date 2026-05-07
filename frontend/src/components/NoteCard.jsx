import { Trash2, Edit3, Pin, CheckCircle2, Circle, ExternalLink } from 'lucide-react';

const MOOD_EMOJI = { great: '🌟', good: '😊', okay: '😐', bad: '😔', awful: '😩' };
const STATUS_COLOR = { raw: '#6b6760', developing: '#c9a96e', ready: '#6abf7b' };
const STATUS_LABEL = { raw: 'Raw', developing: 'Developing', ready: 'Ready' };
const BG = { note: '#1a1814', todo: '#141a16', journal: '#141620', idea: '#16141a', bookmark: '#141618' };

export default function NoteCard({ note, onEdit, onDelete, onPin }) {
  return (
    <div style={{ background: BG[note.type] || 'var(--bg2)', border: `1px solid ${note.pinned ? 'var(--accent)' : 'var(--border)'}`,
      borderRadius: 'var(--radius)', padding: 20, display: 'flex', flexDirection: 'column', gap: 12,
      transition: 'transform .2s, box-shadow .2s', cursor: 'pointer', position: 'relative' }}
      onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
      onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 6, display: 'block',
            color: note.type === 'todo' ? '#6abf7b' : note.type === 'journal' ? '#7b9fc9' : note.type === 'idea' ? '#b07bc9' : note.type === 'bookmark' ? '#7bc9b0' : '#c9a96e' }}>
            {note.type === 'todo' ? '✓ To-Do' : note.type === 'journal' ? '📅 Journal' : note.type === 'idea' ? '💡 Idea' : note.type === 'bookmark' ? '🔗 Bookmark' : '✦ Note'}
          </span>
          <h3 style={{ fontFamily: 'Lora, serif', fontSize: 17, fontWeight: 600, color: 'var(--text)', lineHeight: 1.3 }}>{note.title}</h3>
        </div>
        <div style={{ display: 'flex', gap: 4, marginLeft: 8 }}>
          <button onClick={() => onPin(note)} title="Pin"
            style={{ padding: 6, borderRadius: 6, color: note.pinned ? 'var(--accent)' : 'var(--text-muted)', transition: 'color .15s' }}>
            <Pin size={14} />
          </button>
          <button onClick={() => onEdit(note)} style={{ padding: 6, borderRadius: 6, color: 'var(--text-muted)' }}>
            <Edit3 size={14} />
          </button>
          <button onClick={() => onDelete(note._id)} style={{ padding: 6, borderRadius: 6, color: 'var(--text-muted)', transition: 'color .15s' }}
            onMouseOver={e => e.currentTarget.style.color = 'var(--danger)'}
            onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* NOTE body */}
      {note.type === 'note' && note.content && (
        <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, display: '-webkit-box',
          WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{note.content}</p>
      )}

      {/* TODO body */}
      {note.type === 'todo' && note.todos?.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {note.todos.slice(0, 4).map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              {t.completed ? <CheckCircle2 size={14} color="#6abf7b" /> : <Circle size={14} color="var(--text-muted)" />}
              <span style={{ color: t.completed ? 'var(--text-muted)' : 'var(--text)', textDecoration: t.completed ? 'line-through' : 'none' }}>{t.text}</span>
            </div>
          ))}
          {note.todos.length > 4 && <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>+{note.todos.length - 4} more</span>}
        </div>
      )}

      {/* JOURNAL body */}
      {note.type === 'journal' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 18 }}>{MOOD_EMOJI[note.mood] || '😊'}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {note.journalDate ? new Date(note.journalDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : ''}
            </span>
          </div>
          {note.content && (
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, display: '-webkit-box',
              WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontStyle: 'italic' }}>{note.content}</p>
          )}
        </div>
      )}

      {/* IDEA body */}
      {note.type === 'idea' && (
        <div>
          {note.content && (
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, display: '-webkit-box',
              WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: 10 }}>{note.content}</p>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {note.status && (
              <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 20,
                background: 'var(--bg)', color: STATUS_COLOR[note.status], border: `1px solid ${STATUS_COLOR[note.status]}` }}>
                {STATUS_LABEL[note.status]}
              </span>
            )}
            {note.tags?.slice(0, 3).map(t => (
              <span key={t} style={{ fontSize: 11, color: 'var(--text-muted)' }}>#{t}</span>
            ))}
          </div>
        </div>
      )}

      {/* BOOKMARK body */}
      {note.type === 'bookmark' && (
        <div>
          {note.url && (
            <a href={note.url} target="_blank" rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#7bc9b0',
                textDecoration: 'none', marginBottom: note.content ? 8 : 0, wordBreak: 'break-all' }}>
              <ExternalLink size={12} />
              {note.url.replace(/^https?:\/\//, '').split('/')[0]}
            </a>
          )}
          {note.content && (
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, display: '-webkit-box',
              WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{note.content}</p>
          )}
        </div>
      )}

      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
        {new Date(note.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
      </div>
    </div>
  );
}