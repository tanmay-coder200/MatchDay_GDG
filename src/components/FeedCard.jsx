import { useContext, memo } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { UserContext } from '../context/UserContext.jsx';
import { useCountdown } from '../hooks/useCountdown.js';
import { formatTime, getRelativeTime } from '../utils/time.js';
import { openWhatsApp, generateWhatsAppMessage } from '../utils/whatsapp.js';
import { Clock, MapPin, Award, Users, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const FeedCard = ({ post, distance: propDistance, userCoords }) => {
  const { feedToggle } = useContext(AppContext);
  const { user } = useContext(UserContext);
  const { formatted } = useCountdown(post.gameTime);
  
  // Determine if this is a team/captain post or solo/player post
  const isTeamPost = post.role === 'captain';
  const accentColor = isTeamPost ? 'emerald' : 'sky';
  const borderColor = isTeamPost ? 'border-l-emerald-500' : 'border-l-sky-500';
  
  // Tailwind-safe class names (must be full class names for JIT to work)
  const glowClasses = isTeamPost 
    ? 'absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent rounded-xl'
    : 'absolute inset-0 bg-gradient-to-r from-sky-500/5 to-transparent rounded-xl';
  
  const badgeClasses = isTeamPost
    ? 'px-3 py-1.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-lg border border-emerald-400/30'
    : 'px-3 py-1.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-sky-600 shadow-lg border border-sky-400/30';
  
  const buttonClasses = isTeamPost
    ? 'w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl border border-emerald-400/30'
    : 'w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white shadow-lg hover:shadow-xl border border-sky-400/30';

  // Only calculate/show distance for team posts
  const distance = isTeamPost && propDistance !== undefined 
    ? propDistance 
    : isTeamPost && userCoords
    ? (() => {
        // Calculate distance if not provided
        const R = 6371; // Earth's radius in km
        const dLat = ((post.lat - userCoords.lat) * Math.PI) / 180;
        const dLng = ((post.lng - userCoords.lng) * Math.PI) / 180;
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos((userCoords.lat * Math.PI) / 180) *
            Math.cos((post.lat * Math.PI) / 180) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return Math.round((R * c) * 10) / 10;
      })()
    : null;

  const handleConnect = () => {
    const message = generateWhatsAppMessage(post.name, post.sport, post.role);
    openWhatsApp('', message);
  };

  return (
    <div className={`bg-gradient-to-br from-slate-800 to-slate-800/80 backdrop-blur-sm border border-slate-700/50 ${borderColor} border-l-4 rounded-xl p-5 mb-4 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden`}>
      {/* Animated background glow */}
      <div className={glowClasses} />

      {/* Distance Badge - Only for Teams Hosting */}
      {isTeamPost && distance !== null && (
        <div className="absolute -top-3 -right-3 z-10">
          <span className="px-3 py-1.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-xl flex items-center gap-1 border border-emerald-400/30">
            <MapPin size={14} />
            {distance.toFixed(1)} km
          </span>
        </div>
      )}

      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="flex-1">
          <h3 className="font-bold text-slate-100 text-xl mb-1">{post.sport}</h3>
          <p className="text-slate-400 text-sm">Posted by {post.name}</p>
        </div>
        {/* Skill Level Badge - Always show */}
        <span className={badgeClasses}>
          {post.skillLevel}
        </span>
      </div>

      {post.description && (
        <p className="text-slate-300 text-sm mb-4 leading-relaxed">
          {post.description}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5 text-sm">
        {isTeamPost ? (
          // Teams Hosting: Show distance and game time
          <>
            {distance !== null && (
              <div className="flex items-center gap-2 text-slate-300 bg-slate-700/30 rounded-lg p-3">
                <MapPin size={16} className="text-emerald-400 flex-shrink-0" />
                <span className="font-medium">{distance.toFixed(1)} km away</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-slate-300 bg-slate-700/30 rounded-lg p-3">
              <Clock size={16} className="text-emerald-400 flex-shrink-0" />
              <span className="font-medium">{formatTime(post.gameTime)}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 bg-slate-700/30 rounded-lg p-3">
              <Users size={16} className="text-emerald-400 flex-shrink-0" />
              <span className="font-medium">{post.slotsAvailable} slots</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 bg-slate-700/30 rounded-lg p-3">
              <Award size={16} className="text-emerald-400 flex-shrink-0" />
              <span className="font-medium">₹{post.costShare || 0}</span>
            </div>
          </>
        ) : (
          // Players Needed: Show skill level and time posted
          <>
            <div className="flex items-center gap-2 text-slate-300 bg-slate-700/30 rounded-lg p-3">
              <span className="text-sky-400 font-medium">Skill:</span>
              <span className="font-medium">{post.skillLevel}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 bg-slate-700/30 rounded-lg p-3">
              <Clock size={16} className="text-sky-400 flex-shrink-0" />
              <span className="font-medium">{getRelativeTime(post.createdAt)}</span>
            </div>
            <div className="col-span-1 md:col-span-2 flex items-center gap-2 text-slate-300 bg-slate-700/30 rounded-lg p-3">
              <Clock size={16} className="text-sky-400 flex-shrink-0" />
              <span className="text-sky-400 font-bold text-base">{formatted} left</span>
            </div>
          </>
        )}
      </div>

      {isTeamPost && (
        <div className="text-xs text-slate-400 mb-4 bg-slate-700/20 rounded-lg p-2">
          🏟️ <span className="text-slate-200 font-medium">{post.groundName}</span>
        </div>
      )}

      <button
        onClick={handleConnect}
        className={buttonClasses}
      >
        <MessageCircle size={18} />
        <span>Connect</span>
      </button>
    </div>
  );
};

export default memo(FeedCard);
