import { useContext } from 'react';
import { Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext.jsx';

export default function EmptyState({ showPostButton = false }) {
  const { setShowPostModal } = useContext(AppContext);

  const handlePostGame = () => {
    setShowPostModal(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-12 px-4"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="bg-slate-800 rounded-full p-6 mb-4"
      >
        <Zap size={32} className="text-emerald-500" />
      </motion.div>
      <h3 className="text-lg font-bold text-slate-100 mb-2">No games nearby</h3>
      <p className="text-sm text-slate-400 text-center max-w-xs mb-6">
        {showPostButton
          ? 'No games found within 20km. Be the first to post a game in your area!'
          : 'Be the first to post a game or check back soon'}
      </p>
      <motion.button
        onClick={showPostButton ? handlePostGame : undefined}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold rounded-lg transition-colors"
      >
        {showPostButton ? 'Post a Game' : 'Start the Movement'}
      </motion.button>
    </motion.div>
  );
}
