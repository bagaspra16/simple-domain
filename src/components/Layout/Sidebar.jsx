import { motion } from 'framer-motion';
import { FileText, Pin, Plus, Video, Link as LinkIcon, StickyNote } from 'lucide-react';
import { useNotes } from '../../context/NotesContext';

export function Sidebar({ activeView, setActiveView, onCreateNote, collapsed = false }) {
  const { notes } = useNotes();
  
  const textNotes = notes.filter(n => n.type === 'text').length;
  const linkNotes = notes.filter(n => n.type === 'link').length;
  const videoNotes = notes.filter(n => n.type === 'video').length;

  const menuItems = [
    { id: 'all', label: 'All Notes', icon: FileText, count: notes.length },
    { id: 'pinned', label: 'Pinned', icon: Pin },
    { id: 'text', label: 'Text', icon: StickyNote, count: textNotes },
    { id: 'link', label: 'Links', icon: LinkIcon, count: linkNotes },
    { id: 'video', label: 'Videos', icon: Video, count: videoNotes },
  ];

  return (
    <aside className={`hidden sm:block ${collapsed ? 'sm:w-14 md:w-16' : 'sm:w-56 md:w-64'} glass border-r border-[#1055C9]/20 ${collapsed ? 'p-2' : 'p-4'} h-full overflow-hidden transition-all duration-300`}
      aria-hidden={false}
    >
      {collapsed ? (
        <div className="flex flex-col items-center gap-2 md:gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCreateNote}
            aria-label="Create note"
            className="p-2 rounded-lg border border-[#1055C9]/30 hover:bg-[#1055C9]/10 transition-colors"
            title="New Note"
          >
            <Plus className="w-5 h-5 text-[#1055C9]" />
          </motion.button>
          <nav className="flex flex-col items-center gap-1.5 md:gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              
              return (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveView(item.id)}
                  aria-label={item.label}
                  title={item.label}
                  className={`p-2 rounded-lg transition-all border ${
                    isActive
                      ? 'bg-[#1055C9]/20 border-[#1055C9]/50 text-[#1055C9] shadow-lg shadow-[#1055C9]/20'
                      : 'hover:bg-[#0F0F1A]/50 text-gray-300 border-transparent hover:border-[#1055C9]/20'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#1055C9]' : ''}`} />
                </motion.button>
              );
            })}
          </nav>
        </div>
      ) : (
        <>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCreateNote}
            className="w-full py-3 bg-gradient-to-r from-[#0E3BAE] via-[#1055C9] to-[#4DA3FF] rounded-lg font-medium text-white transition-all duration-300 flex items-center justify-center gap-2 mb-4 md:mb-6 shadow-lg shadow-[#1055C9]/30 hover:shadow-[#1055C9]/50 interactive-glow"
          >
            <Plus className="w-5 h-5" />
            New Note
          </motion.button>

          <nav className="space-y-1.5 md:space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              
              return (
                <motion.button
                  key={item.id}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center justify-between px-3 md:px-4 py-2.5 md:py-3 rounded-lg transition-all border ${
                    isActive
                      ? 'bg-[#1055C9]/20 border-[#1055C9]/50 text-[#1055C9] shadow-lg shadow-[#1055C9]/20'
                      : 'hover:bg-[#0F0F1A]/50 text-gray-300 border-transparent hover:border-[#1055C9]/20'
                  }`}
                >
                  <div className="flex items-center gap-2.5 md:gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-[#1055C9]' : ''}`} />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span className={`text-xs ${isActive ? 'text-[#1055C9]' : 'text-gray-500'}`}>
                      {item.count}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </nav>
        </>
      )}
    </aside>
  );
}

