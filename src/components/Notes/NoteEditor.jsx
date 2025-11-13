import { useState, useEffect, useRef } from 'react';
import { useNotes } from '../../context/NotesContext';

export function NoteEditor({ note, onSave, onCancel }) {
  const { updateNote } = useNotes();
  const [title, setTitle] = useState(note.title || '');
  const [content, setContent] = useState(note.content || '');
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.focus();
      titleRef.current.select();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    updateNote(note.id, { title, content });
    onSave();
  };

  const handleKeyDown = (e, field) => {
    if (e.key === 'Enter' && !e.shiftKey && field === 'title') {
      e.preventDefault();
      contentRef.current?.focus();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3" onClick={(e) => e.stopPropagation()}>
      <input
        ref={titleRef}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => handleKeyDown(e, 'title')}
        onBlur={handleSubmit}
        className="w-full px-2 py-1 bg-black/40 border border-[#1055C9]/50 rounded text-white text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-[#1055C9]"
        placeholder="Title"
      />
      {note.type === 'text' ? (
        <textarea
          ref={contentRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={(e) => handleKeyDown(e, 'content')}
          onBlur={handleSubmit}
          rows={3}
          className="w-full px-2 py-1 bg-black/40 border border-[#1055C9]/50 rounded text-white text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#1055C9]"
          placeholder="Content"
        />
      ) : (
        <input
          ref={contentRef}
          type="url"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={(e) => handleKeyDown(e, 'content')}
          onBlur={handleSubmit}
          className="w-full px-2 py-1 bg-black/40 border border-[#1055C9]/50 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#1055C9]"
          placeholder={note.type === 'video' ? 'Video URL' : 'Link URL'}
        />
      )}
    </form>
  );
}

