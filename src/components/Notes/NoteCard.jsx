import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pin, Trash2, Edit2, Link as LinkIcon, Video, FileText } from 'lucide-react';
import { useNotes } from '../../context/NotesContext';
import { NoteEditor } from './NoteEditor';
import { ConfirmDialog } from '../UI/ConfirmDialog';

const typeIcons = {
  text: FileText,
  link: LinkIcon,
  video: Video,
};

const typeGradients = {
  text: 'from-[#0E3BAE] to-[#1055C9]',
  link: 'from-[#1055C9] to-[#4DA3FF]',
  video: 'from-[#0E3BAE] to-[#4DA3FF]',
};

export function NoteCard({ note, onEdit }) {
  const { deleteNote, togglePin, isPinned } = useNotes();
  const [isHovered, setIsHovered] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const Icon = typeIcons[note.type] || FileText;

  const handleDelete = (e) => {
    e.stopPropagation();
    setIsDeleteOpen(true);
  };

  const handlePin = (e) => {
    e.stopPropagation();
    togglePin(note.id);
  };

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleEditSave = () => {
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: isEditing ? 1 : 1.02, y: isEditing ? 0 : -4 }}
      onHoverStart={() => !isEditing && setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onDoubleClick={handleDoubleClick}
      onClick={() => !isEditing && onEdit(note)}
      className="glass-hover rounded-xl p-6 cursor-pointer relative overflow-hidden group"
    >
      {/* Type indicator bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${typeGradients[note.type]}`} />

      {/* Pin indicator */}
      {isPinned(note.id) && (
        <div className="absolute top-4 right-4 z-10">
          <Pin className="w-4 h-4 text-[#1055C9] fill-[#1055C9] drop-shadow-[0_0_8px_rgba(16,85,201,0.5)]" />
        </div>
      )}

      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className={`p-2 rounded-lg bg-gradient-to-br ${typeGradients[note.type]} opacity-80`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <NoteEditor note={note} onSave={handleEditSave} onCancel={handleEditCancel} />
          ) : (
            <>
              <h3 className="font-semibold text-white mb-1 truncate">{note.title || 'Untitled'}</h3>
              <p className="text-xs text-gray-400">{formatDate(note.createdAt)}</p>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      {!isEditing && (
        <div className="mb-4">
          {note.type === 'video' && note.content ? (
            <div className="aspect-video rounded-lg overflow-hidden bg-black/30">
              <iframe
                src={(() => {
                  const url = note.content;
                  // Handle various YouTube URL formats
                  if (url.includes('youtube.com/watch?v=')) {
                    const videoId = url.split('v=')[1]?.split('&')[0];
                    return `https://www.youtube.com/embed/${videoId}`;
                  } else if (url.includes('youtu.be/')) {
                    const videoId = url.split('youtu.be/')[1]?.split('?')[0];
                    return `https://www.youtube.com/embed/${videoId}`;
                  } else if (url.includes('youtube.com/embed/')) {
                    return url;
                  } else {
                    // Assume it's already an embed URL or try to extract ID
                    return url;
                  }
                })()}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : note.type === 'link' ? (
            <a
              href={note.content}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[#1055C9] hover:text-[#4DA3FF] text-sm truncate block transition-colors"
            >
              {note.content}
            </a>
          ) : (
            <p className="text-gray-300 text-sm line-clamp-3">{note.content}</p>
          )}
        </div>
      )}

      {/* Actions */}
      {!isEditing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="flex items-center gap-2 pt-4 border-t border-[#1055C9]/20"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePin(e);
            }}
            className="p-2 rounded-lg hover:bg-[#1055C9]/10 transition-colors"
          >
            <Pin className={`w-4 h-4 ${isPinned(note.id) ? 'text-[#1055C9] fill-[#1055C9]' : 'text-gray-400'}`} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(note);
            }}
            className="p-2 rounded-lg hover:bg-[#1055C9]/10 transition-colors"
          >
            <Edit2 className="w-4 h-4 text-gray-400 hover:text-[#1055C9] transition-colors" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 rounded-lg hover:bg-red-600/20 transition-colors ml-auto"
          >
            <Trash2 className="w-4 h-4 text-red-500" />
          </button>
        </motion.div>
      )}
    </motion.div>
    <ConfirmDialog
      open={isDeleteOpen}
      onOpenChange={setIsDeleteOpen}
      title="Delete note?"
      description="This action will permanently remove the note. You cannot undo this."
      confirmText="Delete"
      cancelText="Cancel"
      onConfirm={() => deleteNote(note.id)}
    />
  </>);
}

