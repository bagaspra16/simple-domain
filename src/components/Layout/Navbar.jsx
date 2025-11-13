import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, LogOut, User, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { ConfirmDialog } from '../UI/ConfirmDialog';

export function Navbar({ onSearchChange, onToggleSidebar, isSidebarCollapsed = false }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearchChange(value);
  };

  const ToggleIcon = isSidebarCollapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <nav className="glass border-b border-[#1055C9]/20 px-4 sm:px-6 h-14 sm:h-16 sticky top-0 z-20 backdrop-blur-xl flex items-center">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2 sm:gap-3 md:gap-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleSidebar}
            aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-2 rounded-lg glass-hover border border-[#1055C9]/20 hover:border-[#1055C9]/40 transition-all"
          >
            <ToggleIcon className="w-5 h-5 text-[#1055C9]" />
          </motion.button>
          <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-[#0E3BAE] via-[#1055C9] to-[#4DA3FF] bg-clip-text text-transparent neon-text">
            Simple-Domain
          </h1>
          
          <div className="relative w-40 sm:w-64 hidden md:block group">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#1055C9]/70 w-5 h-5 group-focus-within:text-[#1055C9] transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search notes..."
              className="w-full pl-10 pr-4 py-2 bg-[#0F0F1A]/60 border border-[#1055C9]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1055C9]/50 focus:border-[#1055C9] text-white placeholder-gray-500/50 text-sm transition-all hover:border-[#1055C9]/40 focus:bg-[#0F0F1A]/80"
            />
          </div>
        </div>

        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg glass-hover border border-[#1055C9]/20 hover:border-[#1055C9]/40 transition-all"
            >
              <User className="w-5 h-5 text-[#1055C9]" />
            </motion.button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="glass rounded-lg p-2 min-w-[180px] border border-[#1055C9]/30 shadow-xl neon-glow"
              sideOffset={5}
            >
              <DropdownMenu.Item
                onClick={() => setIsLogoutOpen(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-red-600/10 cursor-pointer outline-none text-red-500 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Log out
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        <ConfirmDialog
          open={isLogoutOpen}
          onOpenChange={setIsLogoutOpen}
          title="Log out?"
          description="You will be signed out and redirected to login."
          confirmText="Log out"
          cancelText="Stay"
          onConfirm={handleLogout}
        />
      </div>
    </nav>
  );
}

