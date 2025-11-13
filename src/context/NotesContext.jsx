import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// UUID v4 generator for browser
const uuidv4 = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback implementation
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

const NotesContext = createContext(null);

export function NotesProvider({ children }) {
  const [notes, setNotes] = useLocalStorage('notes', []);
  const [pinned, setPinned] = useLocalStorage('pinned', []);

  const createNote = (type, title, content) => {
    const newNote = {
      id: uuidv4(),
      type,
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    setNotes([...notes, newNote]);
    return newNote;
  };

  const updateNote = (id, updates) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, ...updates } : note
    ));
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
    setPinned(pinned.filter(pinnedId => pinnedId !== id));
  };

  const togglePin = (id) => {
    if (pinned.includes(id)) {
      setPinned(pinned.filter(pinnedId => pinnedId !== id));
    } else {
      setPinned([...pinned, id]);
    }
  };

  const isPinned = (id) => pinned.includes(id);

  return (
    <NotesContext.Provider value={{
      notes,
      pinned,
      createNote,
      updateNote,
      deleteNote,
      togglePin,
      isPinned,
    }}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within NotesProvider');
  }
  return context;
}

