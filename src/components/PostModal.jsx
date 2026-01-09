import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import SoloPlayerForm from './SoloPlayerForm.jsx';
import CaptainForm from './CaptainForm.jsx';

export default function PostModal() {
  const { showPostModal, setShowPostModal } = useContext(AppContext);
  const [selectedRole, setSelectedRole] = useState(null);

  const handleClose = () => {
    setShowPostModal(false);
    setSelectedRole(null);
  };

  if (!showPostModal) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-slate-800 rounded-2xl p-6 w-full max-w-sm max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-emerald-400">
              {selectedRole ? 'Post Your Game' : 'Choose Your Role'}
            </h2>
            <button
              onClick={handleClose}
              className="text-slate-400 hover:text-slate-200"
            >
              <X size={24} />
            </button>
          </div>

          {!selectedRole ? (
            <div className="space-y-3">
              <motion.button
                onClick={() => setSelectedRole('solo')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 bg-slate-700 hover:bg-sky-500/20 border-2 border-sky-500 rounded-xl text-left transition-colors"
              >
                <h3 className="font-bold text-sky-400 mb-1">I'm Looking for a Game</h3>
                <p className="text-sm text-slate-400">
                  Post your profile and find nearby games to join
                </p>
              </motion.button>

              <motion.button
                onClick={() => setSelectedRole('captain')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 bg-slate-700 hover:bg-emerald-500/20 border-2 border-emerald-500 rounded-xl text-left transition-colors"
              >
                <h3 className="font-bold text-emerald-400 mb-1">I'm Hosting a Game</h3>
                <p className="text-sm text-slate-400">
                  List your game and find players to join
                </p>
              </motion.button>
            </div>
          ) : selectedRole === 'solo' ? (
            <SoloPlayerForm onBack={() => setSelectedRole(null)} />
          ) : (
            <CaptainForm onBack={() => setSelectedRole(null)} />
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
