import { useState, useEffect } from 'react';
import { getNotes, createNote, updateNote, deleteNote } from './api/notes';
import NoteCard from './components/NoteCard';
import NoteModal from './components/NoteModal';
import Sidebar from './components/Sidebar';
import { Plus, Search } from 'lucide-react';
import './index.css';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchNotes(); }, []);

  const fetchNotes = async () => {
    try {
      const { data } = await getNotes();
      setNotes(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleSave = async (noteData) => {
    try {
      if (editingNote) {
        const { data } = await updateNote(editingNote._id, noteData);
        setNotes(prev => prev.map(n => n._id === data._id ? data : n));
      } else {
        const { data } = await createNote(noteData);
        setNotes(prev => [data, ...prev]);
      }
    } catch (e) { console.error(e); }
    setModalOpen(false);
    setEditingNote(null);
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setNotes(prev => prev.filter(n => n._id !== id));
    } catch (e) { console.error(e); }
  };

  const handleEdit = (note) => { setEditingNote(note); setModalOpen(true); };
  const handlePin = async (note) => {
    const { data } = await updateNote(note._id, { ...note, pinned: !note.pinned });
    setNotes(prev => prev.map(n => n._id === data._id ? data : n));
  };

  const filtered = notes.filter(n => {
    const matchType = filter === 'all' || n.type === filter;
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content?.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const pinned = filtered.filter(n => n.pinned);
  const unpinned = filtered.filter(n => !n.pinned);

  const filterLabel = filter === 'all' ? 'Everything'
    : filter === 'note' ? 'Notes'
    : filter === 'todo' ? 'To-Dos'
    : filter === 'journal' ? 'Journal'
    : filter === 'idea' ? 'Ideas'
    : 'Bookmarks';

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar filter={filter} setFilter={setFilter} notes={notes} />

      <main style={{ flex: 1, padding: '40px 48px', marginLeft: '260px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36 }}>
          <div>
            <h1 style={{ fontFamily: 'Lora, serif', fontSize: 32, fontWeight: 600, color: 'var(--accent)', letterSpacing: '-0.5px' }}>
              ThoughtSpace
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>
              {notes.length} item{notes.length !== 1 ? 's' : ''} · {filterLabel}
            </p>
          </div>
          <button onClick={() => { setEditingNote(null); setModalOpen(true); }}
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--accent)', color: '#0f0f0f',
              padding: '10px 20px', borderRadius: 8, fontWeight: 600, fontSize: 14, transition: 'opacity .2s' }}
            onMouseOver={e => e.currentTarget.style.opacity = '0.85'}
            onMouseOut={e => e.currentTarget.style.opacity = '1'}>
            <Plus size={16} /> New
          </button>
        </div>

        <div style={{ position: 'relative', marginBottom: 32 }}>
          <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search your thoughts..."
            style={{ width: '100%', maxWidth: 400, padding: '10px 14px 10px 40px',
              background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8,
              color: 'var(--text)', fontSize: 14, outline: 'none' }} />
        </div>

        {loading ? (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: 80 }}>Loading...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: 100 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✦</div>
            <p style={{ color: 'var(--text-muted)' }}>Nothing here yet. Create your first item.</p>
          </div>
        ) : (
          <>
            {pinned.length > 0 && (
              <section style={{ marginBottom: 32 }}>
                <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, color: 'var(--text-muted)', marginBottom: 14, textTransform: 'uppercase' }}>📌 Pinned</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
                  {pinned.map(note => <NoteCard key={note._id} note={note} onEdit={handleEdit} onDelete={handleDelete} onPin={handlePin} />)}
                </div>
              </section>
            )}
            {unpinned.length > 0 && (
              <section>
                {pinned.length > 0 && <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, color: 'var(--text-muted)', marginBottom: 14, textTransform: 'uppercase' }}>Other</p>}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
                  {unpinned.map(note => <NoteCard key={note._id} note={note} onEdit={handleEdit} onDelete={handleDelete} onPin={handlePin} />)}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      {modalOpen && (
        <NoteModal note={editingNote} onSave={handleSave} onClose={() => { setModalOpen(false); setEditingNote(null); }} />
      )}
    </div>
  );
}