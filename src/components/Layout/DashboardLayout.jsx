import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MobileFooterNav } from './MobileFooterNav';

export function DashboardLayout({ 
  children, 
  activeView, 
  setActiveView, 
  onCreateNote,
  onSearchChange 
}) {
  // subtle pointer-based parallax for background accents
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const toggleSidebar = () => setIsSidebarCollapsed(prev => !prev);

  return (
    <div className="min-h-screen bg-[#0B0B13] text-white">
      {/* Navbar */}
      <Navbar onSearchChange={onSearchChange} onToggleSidebar={toggleSidebar} isSidebarCollapsed={isSidebarCollapsed} />

      <div className="flex">
        {/* Sidebar (hidden on mobile) */}
        <div className="hidden sm:block">
          <Sidebar 
            activeView={activeView} 
            setActiveView={setActiveView}
            onCreateNote={onCreateNote}
            collapsed={isSidebarCollapsed}
          />
        </div>

        {/* Main content */}
        <main className="flex-1 h-[calc(100vh-56px)] sm:h-[calc(100vh-64px)] p-4 sm:p-6 lg:p-8 pb-20 sm:pb-0 overflow-auto">
          {children}
        </main>
      </div>

      {/* Mobile footer nav (icons-only) */}
      <MobileFooterNav
        activeView={activeView}
        setActiveView={setActiveView}
        onCreateNote={onCreateNote}
      />
    </div>
  );
}

