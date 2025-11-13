import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DashboardLayout } from '../components/Layout/DashboardLayout';
import { NoteCard } from '../components/Notes/NoteCard';
import { NoteModal } from '../components/Notes/NoteModal';
import { useNotes } from '../context/NotesContext';
import { FileText } from 'lucide-react';

export function Dashboard() {
  const { notes, isPinned } = useNotes();
  const [activeView, setActiveView] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const filteredNotes = useMemo(() => {
    let filtered = notes;

    // Filter by view
    if (activeView === 'pinned') {
      filtered = filtered.filter(note => isPinned(note.id));
    } else if (activeView !== 'all') {
      filtered = filtered.filter(note => note.type === activeView);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        note =>
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query) ||
          note.type.toLowerCase().includes(query)
      );
    }

    // Sort: pinned first, then by date
    return filtered.sort((a, b) => {
      const aPinned = isPinned(a.id);
      const bPinned = isPinned(b.id);
      if (aPinned && !bPinned) return -1;
      if (!aPinned && bPinned) return 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [notes, activeView, searchQuery, isPinned]);

  const handleCreateNote = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingNote(null);
  };

  return (
    <DashboardLayout
      activeView={activeView}
      setActiveView={setActiveView}
      onCreateNote={handleCreateNote}
      onSearchChange={setSearchQuery}
    >
      <div>
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
            {activeView === 'all' && 'All Notes'}
            {activeView === 'pinned' && 'Pinned Notes'}
            {activeView === 'text' && 'Text Notes'}
            {activeView === 'link' && 'Link Notes'}
            {activeView === 'video' && 'Video Notes'}
          </h2>
          <p className="text-gray-400 text-sm">
            {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
          </p>
        </div>

        {filteredNotes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-16 sm:py-20 glass rounded-xl"
          >
            <FileText className="w-12 h-12 sm:w-16 sm:h-16 text-gray-600 mb-4" />
            <p className="text-gray-400 text-base sm:text-lg mb-2">No notes found</p>
            <p className="text-gray-500 text-sm">
              {searchQuery ? 'Try a different search query' : 'Create your first note to get started'}
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={handleEditNote}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <NoteModal
        open={isModalOpen}
        onOpenChange={handleCloseModal}
        note={editingNote}
      />
    </DashboardLayout>
  );
}

