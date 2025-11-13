import { motion, AnimatePresence } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { X, AlertTriangle } from 'lucide-react';

export function ConfirmDialog({ open, onOpenChange, title = 'Confirm Action', description = '', confirmText = 'Confirm', cancelText = 'Cancel', onConfirm }) {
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
                  className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
                >
                  <div className="glass rounded-2xl p-6 border border-red-500/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-red-400/10 pointer-events-none" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-white">{title}</h2>
                        <Dialog.Close asChild>
                          <button className="p-2 rounded-lg hover:bg-red-600/10 transition-colors">
                            <X className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors" />
                          </button>
                        </Dialog.Close>
                      </div>
                      <div className="flex items-start gap-3 mb-4">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                        <p className="text-gray-300 text-sm">
                          {description}
                        </p>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Dialog.Close asChild>
                          <button
                            type="button"
                            onClick={() => onOpenChange(false)}
                            className="px-5 py-2 rounded-lg border border-red-500/30 hover:bg-red-600/10 transition-colors text-gray-300 hover:text-white"
                          >
                            {cancelText}
                          </button>
                        </Dialog.Close>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => { onConfirm?.(); onOpenChange(false); }}
                          className="px-5 py-2 bg-gradient-to-r from-red-600 via-red-500 to-red-400 rounded-lg font-medium text-white transition-all duration-300 shadow-lg shadow-red-600/30 hover:shadow-red-500/50"
                        >
                          {confirmText}
                        </motion.button>
                      </div>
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