import { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

const MOODS = ['great', 'good', 'okay', 'bad', 'awful'];
const MOOD_EMOJI = { great: '🌟', good: '😊', okay: '😐', bad: '😔', awful: '😩' };
const STATUSES = ['raw', 'developing', 'ready'];
const STATUS_LABEL = { raw: '💭 Raw', developing: '🔧 Developing', ready: '✅ Ready' };

export default function NoteModal({ note, onSave, onClose }) {
  const [type, setType] = useState('note');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [journalDate, setJournalDate] = useState(new Date().toISOString().split('T')[0]);
  const [mood, setMood] = useState('good');
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState('');
  const [status, setStatus] = useState('raw');
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (note) {
      setType(note.type);
      setTitle(note.title);
      setContent(note.content || '');
      setTodos(note.todos || []);
      setJournalDate(note.journalDate ? new Date(note.journalDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]);
      setMood(note.mood || 'good');
      setTags(note.tags || []);
      setStatus(note.status || 'raw');
      setUrl(note.url || '');
    }
  }, [note]);

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos([...todos, { text: newTodo.trim(), completed: false }]);
    setNewTodo('');
  };
  const toggleTodo = (i) => setTodos(todos.map((t, idx) => idx === i ? { ...t, completed: !t.completed } : t));
  const removeTodo = (i) => setTodos(todos.filter((_, idx) => idx !== i));

  const addTag = () => {
    const t = newTag.trim().toLowerCase().replace(/\s+/g, '-');
    if (!t || tags.includes(t)) return;
    setTags([...tags, t]);
    setNewTag('');
  };
  const removeTag = (t) => setTags(tags.filter(x => x !== t));

  const handleSubmit = () => {
    if (!title.trim()) return alert('Title is required');
    if (type === 'bookmark' && !url.trim()) return alert('URL is required');
    onSave({ title, content, type, todos, pinned: note?.pinned || false, journalDate, mood, tags, status, url });
  };

  const types = [
    { id: 'note', label: '✦ Note' },
    { id: 'todo', label: '✓ To-Do' },
    { id: 'journal', label: '📅 Journal' },
    { id: 'idea', label: '💡 Idea' },
    { id: 'bookmark', label: '🔗 Bookmark' },
  ];

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex',
      alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16,
        width: '100%', maxWidth: 560, padding: 32, boxShadow: 'var(--shadow)', maxHeight: '90vh', overflowY: 'auto' }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontFamily: 'Lora, serif', fontSize: 22, color: 'var(--accent)' }}>{note ? 'Edit Item' : 'New Item'}</h2>
          <button onClick={onClose} style={{ color: 'var(--text-muted)', padding: 4 }}><X size={20} /></button>
        </div>

        {/* Type Selector */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
          {types.map(t => (
            <button key={t.id} onClick={() => setType(t.id)}
              style={{ padding: '7px 14px', borderRadius: 8, fontSize: 12, fontWeight: 500,
                background: type === t.id ? 'var(--accent)' : 'var(--bg3)',
                color: type === t.id ? '#0f0f0f' : 'var(--text-muted)', transition: 'all .15s' }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Title */}
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title..."
          style={{ width: '100%', padding: '12px 14px', background: 'var(--bg3)', border: '1px solid var(--border)',
            borderRadius: 8, color: 'var(--text)', fontSize: 16, fontFamily: 'Lora, serif', marginBottom: 16, outline: 'none' }} />

        {/* NOTE */}
        {type === 'note' && (
          <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Write your thoughts..."
            rows={6} style={{ width: '100%', padding: '12px 14px', background: 'var(--bg3)', border: '1px solid var(--border)',
              borderRadius: 8, color: 'var(--text)', fontSize: 14, lineHeight: 1.7, resize: 'vertical', outline: 'none', marginBottom: 16 }} />
        )}

        {/* TODO */}
        {type === 'todo' && (
          <div style={{ marginBottom: 16 }}>
            {todos.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <input type="checkbox" checked={t.completed} onChange={() => toggleTodo(i)} style={{ accentColor: 'var(--accent)', width: 16, height: 16 }} />
                <span style={{ flex: 1, fontSize: 14, color: t.completed ? 'var(--text-muted)' : 'var(--text)', textDecoration: t.completed ? 'line-through' : 'none' }}>{t.text}</span>
                <button onClick={() => removeTodo(i)} style={{ color: 'var(--text-muted)', padding: 4 }}><Trash2 size={13} /></button>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <input value={newTodo} onChange={e => setNewTodo(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTodo()}
                placeholder="Add task, press Enter..." style={{ flex: 1, padding: '10px 12px', background: 'var(--bg3)',
                  border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 13, outline: 'none' }} />
              <button onClick={addTodo} style={{ padding: '10px 14px', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--accent)' }}>
                <Plus size={16} />
              </button>
            </div>
          </div>
        )}

        {/* JOURNAL */}
        {type === 'journal' && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 12, marginBottom: 14, alignItems: 'center' }}>
              <input type="date" value={journalDate} onChange={e => setJournalDate(e.target.value)}
                style={{ padding: '10px 12px', background: 'var(--bg3)', border: '1px solid var(--border)',
                  borderRadius: 8, color: 'var(--text)', fontSize: 13, outline: 'none' }} />
              <div style={{ display: 'flex', gap: 6 }}>
                {MOODS.map(m => (
                  <button key={m} onClick={() => setMood(m)} title={m}
                    style={{ fontSize: 20, padding: '4px 6px', borderRadius: 8, background: mood === m ? 'var(--bg3)' : 'transparent',
                      border: mood === m ? '1px solid var(--accent)' : '1px solid transparent', transition: 'all .15s' }}>
                    {MOOD_EMOJI[m]}
                  </button>
                ))}
              </div>
            </div>
            <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="What's on your mind today..."
              rows={7} style={{ width: '100%', padding: '12px 14px', background: 'var(--bg3)', border: '1px solid var(--border)',
                borderRadius: 8, color: 'var(--text)', fontSize: 14, lineHeight: 1.8, resize: 'vertical', outline: 'none' }} />
          </div>
        )}

        {/* IDEA */}
        {type === 'idea' && (
          <div style={{ marginBottom: 16 }}>
            <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Dump your idea here..."
              rows={5} style={{ width: '100%', padding: '12px 14px', background: 'var(--bg3)', border: '1px solid var(--border)',
                borderRadius: 8, color: 'var(--text)', fontSize: 14, lineHeight: 1.7, resize: 'vertical', outline: 'none', marginBottom: 12 }} />
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              {STATUSES.map(s => (
                <button key={s} onClick={() => setStatus(s)}
                  style={{ padding: '7px 14px', borderRadius: 8, fontSize: 12,
                    background: status === s ? 'var(--accent)' : 'var(--bg3)',
                    color: status === s ? '#0f0f0f' : 'var(--text-muted)', transition: 'all .15s' }}>
                  {STATUS_LABEL[s]}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
              {tags.map(t => (
                <span key={t} style={{ padding: '4px 10px', background: 'var(--bg3)', border: '1px solid var(--border)',
                  borderRadius: 20, fontSize: 12, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  #{t}
                  <button onClick={() => removeTag(t)} style={{ color: 'var(--text-muted)', lineHeight: 1 }}>×</button>
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input value={newTag} onChange={e => setNewTag(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTag()}
                placeholder="Add tag, press Enter..." style={{ flex: 1, padding: '10px 12px', background: 'var(--bg3)',
                  border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 13, outline: 'none' }} />
              <button onClick={addTag} style={{ padding: '10px 14px', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--accent)' }}>
                <Plus size={16} />
              </button>
            </div>
          </div>
        )}

        {/* BOOKMARK */}
        {type === 'bookmark' && (
          <div style={{ marginBottom: 16 }}>
            <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://..."
              style={{ width: '100%', padding: '12px 14px', background: 'var(--bg3)', border: '1px solid var(--border)',
                borderRadius: 8, color: 'var(--text)', fontSize: 14, marginBottom: 12, outline: 'none' }} />
            <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Why are you saving this? (optional)"
              rows={3} style={{ width: '100%', padding: '12px 14px', background: 'var(--bg3)', border: '1px solid var(--border)',
                borderRadius: 8, color: 'var(--text)', fontSize: 14, lineHeight: 1.7, resize: 'vertical', outline: 'none' }} />
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
          <button onClick={onClose} style={{ padding: '10px 20px', borderRadius: 8, color: 'var(--text-muted)', background: 'var(--bg3)', fontSize: 14 }}>Cancel</button>
          <button onClick={handleSubmit} style={{ padding: '10px 24px', borderRadius: 8, background: 'var(--accent)', color: '#0f0f0f', fontWeight: 600, fontSize: 14 }}>
            {note ? 'Update' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
}