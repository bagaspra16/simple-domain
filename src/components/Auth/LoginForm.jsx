import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { User, Lock, Globe, AlertTriangle } from 'lucide-react';

export function LoginForm({ onSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (login(username, password)) {
      onSuccess();
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md"
    >
      <div className="glass rounded-2xl p-8 neon-glow border border-[#1055C9]/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1055C9]/10 via-transparent to-[#4DA3FF]/10 pointer-events-none" />
        <div className="relative z-10">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Globe className="w-6 h-6 text-[#1055C9] drop-shadow-[0_0_10px_rgba(16,85,201,0.6)]" />
              </motion.div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#0E3BAE] via-[#1055C9] to-[#4DA3FF] bg-clip-text text-transparent neon-text">
                Welcome back
              </h1>
            </div>
            <p className="text-gray-400 text-sm">The world's best note-taking app</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#1055C9] mb-2">
                Username
              </label>
              <div className="relative group">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#1055C9]/70 w-5 h-5 group-focus-within:text-[#1055C9] transition-colors" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#0F0F1A]/60 border border-[#1055C9]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1055C9]/50 focus:border-[#1055C9] text-white placeholder-gray-500/50 transition-all hover:border-[#1055C9]/40 focus:bg-[#0F0F1A]/80"
                  placeholder="Enter your username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1055C9] mb-2">
                Password
              </label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#1055C9]/70 w-5 h-5 group-focus-within:text-[#1055C9] transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#0F0F1A]/60 border border-[#1055C9]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1055C9]/50 focus:border-[#1055C9] text-white placeholder-gray-500/50 transition-all hover:border-[#1055C9]/40 focus:bg-[#0F0F1A]/80"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 justify-center rounded-lg border border-red-500/40 bg-red-600/15 px-3 py-2"
              >
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span className="text-red-400 font-medium text-sm">{error}</span>
              </motion.div>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-gradient-to-r from-[#0E3BAE] via-[#1055C9] to-[#4DA3FF] rounded-lg font-medium text-white transition-all duration-300 shadow-lg shadow-[#1055C9]/30 hover:shadow-[#1055C9]/50 interactive-glow relative overflow-hidden group"
            >
              <span className="relative z-10">Continue</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#1055C9] via-[#0E3BAE] to-[#4DA3FF] opacity-0 group-hover:opacity-100 transition-opacity"
                initial={false}
              />
            </motion.button>
          </form>
          <div className="mt-6 pt-6 border-t border-[#1055C9]/20">
            <p className="text-xs text-gray-400 text-center">
              There's no chance if you don't have an access, <span className="text-[#1055C9] hover:text-[#4DA3FF] transition-colors font-medium">are you The One?</span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

