import { useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { SPORTS } from '../data/sports.js';
import { motion } from 'framer-motion';

export default function FilterBar() {
  const { selectedSport, setSelectedSport } = useContext(AppContext);

  return (
    <div className="mb-6 overflow-x-auto scrollbar-hide">
      <div className="flex gap-3 px-4 pb-2 min-w-min">
        {SPORTS.map((sport) => (
          <motion.button
            key={sport.id}
            onClick={() => setSelectedSport(sport.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-all text-sm ${
              selectedSport === sport.id
                ? 'bg-emerald-500 text-slate-900 shadow-lg'
                : 'bg-slate-800 text-slate-300 border border-slate-700 hover:border-emerald-500'
            }`}
          >
            {sport.name}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
