import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { X, FileText, Link as LinkIcon, Video } from 'lucide-react';
import { useNotes } from '../../context/NotesContext';

const noteTypes = [
  { id: 'text', label: 'Text', icon: FileText },
  { id: 'link', label: 'Link', icon: LinkIcon },
  { id: 'video', label: 'Video', icon: Video },
];

export function NoteModal({ open, onOpenChange, note = null }) {
  const { createNote, updateNote } = useNotes();
  const [type, setType] = useState(note?.type || 'text');
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  useEffect(() => {
    if (note) {
      setType(note.type);
      setTitle(note.title);
      setContent(note.content);
    } else {
      setType('text');
      setTitle('');
      setContent('');
    }
  }, [note, open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (note) {
      updateNote(note.id, { type, title, content });
    } else {
      createNote(type, title, content);
    }
    
    onOpenChange(false);
  };

  const selectedType = noteTypes.find(t => t.id === type);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <AnimatePresence>
          {open && (
            <>
              <Dialog.Overlay asChild>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
                />
              </Dialog.Overlay>
              <Dialog.Content asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl"
                >
                  <div className="glass rounded-2xl p-6 neon-glow border border-[#1055C9]/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1055C9]/10 via-transparent to-[#4DA3FF]/10 pointer-events-none" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-[#0E3BAE] via-[#1055C9] to-[#4DA3FF] bg-clip-text text-transparent">
                          {note ? 'Edit Note' : 'Create New Note'}
                        </h2>
                        <Dialog.Close asChild>
                          <button className="p-2 rounded-lg hover:bg-[#1055C9]/10 transition-colors">
                            <X className="w-5 h-5 text-gray-400 hover:text-[#1055C9] transition-colors" />
                          </button>
                        </Dialog.Close>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Type Selection */}
                        <div>
                          <label className="block text-sm font-medium text-[#1055C9] mb-3">
                            Note Type
                          </label>
                          <div className="grid grid-cols-3 gap-3">
                            {noteTypes.map((noteType) => {
                              const Icon = noteType.icon;
                              const isSelected = type === noteType.id;
                              
                              return (
                                <button
                                  key={noteType.id}
                                  type="button"
                                  onClick={() => setType(noteType.id)}
                                  className={`p-4 rounded-lg border-2 transition-all ${
                                    isSelected
                                      ? 'border-[#1055C9] bg-[#1055C9]/20 shadow-lg shadow-[#1055C9]/20'
                                      : 'border-[#1055C9]/20 hover:border-[#1055C9]/40 bg-[#0F0F1A]/40'
                                  }`}
                                >
                                  <Icon className={`w-6 h-6 mx-auto mb-2 ${isSelected ? 'text-[#1055C9]' : 'text-gray-400'}`} />
                                  <span className={`text-sm font-medium ${isSelected ? 'text-[#1055C9]' : 'text-gray-400'}`}>
                                    {noteType.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Title */}
                        <div>
                          <label className="block text-sm font-medium text-[#1055C9] mb-2">
                            Title
                          </label>
                          <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-3 bg-[#0F0F1A]/60 border border-[#1055C9]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1055C9]/50 focus:border-[#1055C9] text-white placeholder-gray-500/50 transition-all hover:border-[#1055C9]/40 focus:bg-[#0F0F1A]/80"
                            placeholder="Enter note title"
                            required
                          />
                        </div>

                        {/* Content */}
                        <div>
                          <label className="block text-sm font-medium text-[#1055C9] mb-2">
                            {type === 'video' ? 'Video URL (YouTube)' : type === 'link' ? 'Link URL' : 'Content'}
                          </label>
                          {type === 'text' ? (
                            <textarea
                              value={content}
                              onChange={(e) => setContent(e.target.value)}
                              rows={6}
                              className="w-full px-4 py-3 bg-[#0F0F1A]/60 border border-[#1055C9]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1055C9]/50 focus:border-[#1055C9] text-white placeholder-gray-500/50 resize-none transition-all hover:border-[#1055C9]/40 focus:bg-[#0F0F1A]/80"
                              placeholder="Enter note content"
                              required
                            />
                          ) : (
                            <input
                              type="url"
                              value={content}
                              onChange={(e) => setContent(e.target.value)}
                              className="w-full px-4 py-3 bg-[#0F0F1A]/60 border border-[#1055C9]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1055C9]/50 focus:border-[#1055C9] text-white placeholder-gray-500/50 transition-all hover:border-[#1055C9]/40 focus:bg-[#0F0F1A]/80"
                              placeholder={type === 'video' ? 'https://youtube.com/watch?v=...' : 'https://example.com'}
                              required
                            />
                          )}
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenChange(false)}
                            className="px-6 py-2 rounded-lg border border-[#1055C9]/20 hover:bg-[#1055C9]/10 transition-colors text-gray-300 hover:text-white"
                          >
                            Cancel
                          </button>
                          <motion.button
                            type="submit"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-6 py-2 bg-gradient-to-r from-[#0E3BAE] via-[#1055C9] to-[#4DA3FF] rounded-lg font-medium text-white transition-all duration-300 shadow-lg shadow-[#1055C9]/30 hover:shadow-[#1055C9]/50 interactive-glow"
                          >
                            {note ? 'Update' : 'Create'}
                          </motion.button>
                        </div>
                      </form>
                    </div>
                  </div>
                </motion.div>
              </Dialog.Content>
            </>
          )}
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

