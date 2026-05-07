import { StickyNote, CheckSquare, LayoutGrid, BookOpen, Lightbulb, Bookmark } from 'lucide-react';

export default function Sidebar({ filter, setFilter, notes }) {
  const counts = {
    all: notes.length,
    note: notes.filter(n => n.type === 'note').length,
    todo: notes.filter(n => n.type === 'todo').length,
    journal: notes.filter(n => n.type === 'journal').length,
    idea: notes.filter(n => n.type === 'idea').length,
    bookmark: notes.filter(n => n.type === 'bookmark').length,
  };
  const items = [
    { id: 'all', label: 'All Items', icon: <LayoutGrid size={16} /> },
    { id: 'note', label: 'Notes', icon: <StickyNote size={16} /> },
    { id: 'todo', label: 'To-Do Lists', icon: <CheckSquare size={16} /> },
    { id: 'journal', label: 'Journal', icon: <BookOpen size={16} /> },
    { id: 'idea', label: 'Ideas', icon: <Lightbulb size={16} /> },
    { id: 'bookmark', label: 'Bookmarks', icon: <Bookmark size={16} /> },
  ];

  return (
    <aside style={{ width: 260, position: 'fixed', top: 0, left: 0, height: '100vh',
      background: 'var(--bg2)', borderRight: '1px solid var(--border)', padding: '32px 16px',
      display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ padding: '0 12px', marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'Lora, serif', fontSize: 20, fontWeight: 600, color: 'var(--accent)' }}>ThoughtSpace</h2>
        <p style={{ fontFamily: 'Lora, serif', fontStyle: 'italic', fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
          your personal workspace
        </p>
      </div>
      {items.map(item => (
        <button key={item.id} onClick={() => setFilter(item.id)}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 12px', borderRadius: 8, width: '100%', textAlign: 'left',
            background: filter === item.id ? 'var(--bg3)' : 'transparent',
            color: filter === item.id ? 'var(--accent)' : 'var(--text-muted)',
            fontSize: 14, fontWeight: filter === item.id ? 500 : 400, transition: 'all .15s' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{item.icon}{item.label}</span>
          <span style={{ fontSize: 12, background: 'var(--bg)', padding: '2px 8px', borderRadius: 20 }}>{counts[item.id]}</span>
        </button>
      ))}
      <div style={{ marginTop: 'auto', padding: '12px', borderTop: '1px solid var(--border)' }}>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.6 }}>
          ThoughtSpace — organize your mind, one note at a time.
        </p>
      </div>
    </aside>
  );
}