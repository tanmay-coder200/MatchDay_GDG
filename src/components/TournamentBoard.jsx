import { useContext, useMemo, useState } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import TournamentCard from './TournamentCard.jsx';
import { motion } from 'framer-motion';

export default function TournamentBoard() {
  const { tournaments } = useContext(AppContext);
  const [selectedState, setSelectedState] = useState('all');
  const [selectedSport, setSelectedSport] = useState('all');

  const filteredTournaments = useMemo(() => {
    return tournaments.filter((t) => {
      const stateMatch = selectedState === 'all' || t.state === selectedState;
      const sportMatch = selectedSport === 'all' || t.sport === selectedSport;
      return stateMatch && sportMatch;
    });
  }, [tournaments, selectedState, selectedSport]);

  const states = ['all', ...new Set(tournaments.map((t) => t.state))];
  const sports = ['all', ...new Set(tournaments.map((t) => t.sport))];

  return (
    <div className="px-4">
      <div className="mb-6 space-y-3">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Filter by State
          </label>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
          >
            {states.map((state) => (
              <option key={state} value={state}>
                {state === 'all' ? 'All States' : state}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Filter by Sport
          </label>
          <select
            value={selectedSport}
            onChange={(e) => setSelectedSport(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
          >
            {sports.map((sport) => (
              <option key={sport} value={sport}>
                {sport === 'all' ? 'All Sports' : sport}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredTournaments.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-slate-400 mb-4">No tournaments found</p>
          <p className="text-slate-500 text-sm">Try adjusting your filters</p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {filteredTournaments.map((tournament) => (
            <TournamentCard key={tournament.id} tournament={tournament} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
