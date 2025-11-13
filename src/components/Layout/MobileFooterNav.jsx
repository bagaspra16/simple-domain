import { motion } from 'framer-motion';
import { FileText, Pin, Plus, Video, Link as LinkIcon, StickyNote } from 'lucide-react';

export function MobileFooterNav({ activeView, setActiveView, onCreateNote }) {
  const items = [
    { id: 'all', icon: FileText, label: 'All' },
    { id: 'pinned', icon: Pin, label: 'Pinned' },
    { id: 'text', icon: StickyNote, label: 'Text' },
    { id: 'link', icon: LinkIcon, label: 'Links' },
    { id: 'video', icon: Video, label: 'Videos' },
  ];

  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-30">
      <div className="glass border-t border-[#1055C9]/20 backdrop-blur-xl">
        <div className="flex items-start justify-between px-3 py-2">
          {/* Icons-only listing at the top of the footer */}
          <nav className="flex-1 flex items-center justify-around">
            {items.map(({ id, icon: Icon, label }) => {
              const isActive = activeView === id;
              return (
                <motion.button
                  key={id}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveView(id)}
                  aria-label={label}
                  title={label}
                  className={`p-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#1055C9]/15 text-[#1055C9]'
                      : 'hover:bg-[#0F0F1A]/50 text-gray-300'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#1055C9]' : ''}`} />
                </motion.button>
              );
            })}
          </nav>

          {/* New note quick action */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCreateNote}
            aria-label="New Note"
            title="New Note"
            className="p-2 rounded-lg border border-[#1055C9]/30 hover:bg-[#1055C9]/10 transition-colors ml-2"
          >
            <Plus className="w-5 h-5 text-[#1055C9]" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}