import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen grid-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center glass rounded-2xl p-12 neon-glow"
      >
        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-[#0E3BAE] to-[#4DA3FF] bg-clip-text text-transparent">
          404
        </h1>
        <p className="text-gray-400 mb-8">Page not found</p>
        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-[#0E3BAE] to-[#4DA3FF] rounded-lg font-medium text-white hover:from-[#1055C9] hover:to-[#4DA3FF] transition-all duration-200 flex items-center gap-2 mx-auto"
          >
            <Home className="w-5 h-5" />
            Go to Dashboard
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}

