import { motion } from 'framer-motion';
import { Calendar, MapPin, Trophy, ExternalLink } from 'lucide-react';

export default function TournamentCard({ tournament }) {
  const getLinkIcon = () => {
    if (tournament.linkType === 'instagram') {
      return '📱';
    } else if (tournament.linkType === 'twitter') {
      return '𝕏';
    }
    return '🔗';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-4"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-slate-100 text-lg">{tournament.name}</h3>
          <p className="text-slate-400 text-sm">{tournament.sport}</p>
        </div>
        <span className="px-2 py-1 rounded text-xs font-bold bg-emerald-500/20 text-emerald-400">
          {tournament.state}
        </span>
      </div>

      <div className="space-y-2 mb-4 text-sm text-slate-300">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-emerald-500" />
          <span>{tournament.date}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-emerald-500" />
          <span>{tournament.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Trophy size={16} className="text-emerald-500" />
          <span>{tournament.startTime}</span>
        </div>
      </div>

      <motion.a
        href={tournament.externalLink}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-2 rounded-lg font-bold flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-900 transition-colors inline-block"
      >
        {getLinkIcon()} View More
        <ExternalLink size={16} />
      </motion.a>
    </motion.div>
  );
}
