import { useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { motion } from 'framer-motion';

export default function FeedToggle() {
  const { feedToggle, setFeedToggle } = useContext(AppContext);

  return (
    <div className="px-4 mb-6">
      <div className="flex gap-3 bg-slate-800 rounded-lg p-1">
        <motion.button
          onClick={() => setFeedToggle('solo')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
            feedToggle === 'solo'
              ? 'bg-sky-500 text-slate-900 shadow-lg'
              : 'text-slate-300'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Players Needed
        </motion.button>
        <motion.button
          onClick={() => setFeedToggle('captain')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
            feedToggle === 'captain'
              ? 'bg-emerald-500 text-slate-900 shadow-lg'
              : 'text-slate-300'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Teams Hosting
        </motion.button>
      </div>
    </div>
  );
}
