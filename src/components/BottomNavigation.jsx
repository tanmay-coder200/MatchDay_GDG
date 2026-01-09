import { useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { Flame, Trophy, Plus, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BottomNavigation() {
  const { currentView, setCurrentView, showPostModal, setShowPostModal } =
    useContext(AppContext);

  const navItems = [
    { id: 'feed', icon: Flame, label: 'Feed' },
    { id: 'tournaments', icon: Trophy, label: 'Tournaments' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-slate-700/50 z-[1000] shadow-2xl">
      <div className="grid grid-cols-4 items-center h-20 max-w-md mx-auto relative px-2">
        {/* Feed button */}
        <button
          onClick={() => setCurrentView('feed')}
          className={`flex flex-col items-center justify-center h-16 transition-colors ${currentView === 'feed' ? 'text-emerald-400' : 'text-slate-400'
            }`}
        >
          <Flame size={24} />
          <span className="text-xs mt-1">Feed</span>
        </button>

        {/* Tournaments button */}
        <button
          onClick={() => setCurrentView('tournaments')}
          className={`flex flex-col items-center justify-center h-16 transition-colors ${currentView === 'tournaments' ? 'text-emerald-400' : 'text-slate-400'
            }`}
        >
          <Trophy size={24} />
          <span className="text-xs mt-1">Tournaments</span>
        </button>

        {/* Center - Plus button (elevated above nav bar) */}
        <div className="flex items-center justify-center">
          <button
            onClick={() => setShowPostModal(true)}
            className="absolute -top-6 bg-gradient-to-r from-emerald-500 to-sky-500 hover:from-emerald-600 hover:to-sky-600 rounded-full p-4 shadow-xl border-4 border-slate-900 transition-all hover:scale-110"
          >
            <Plus size={28} className="text-white" strokeWidth={2.5} />
          </button>
        </div>

        {/* Profile button */}
        <button
          onClick={() => setCurrentView('profile')}
          className={`flex flex-col items-center justify-center h-16 transition-colors ${currentView === 'profile' ? 'text-emerald-400' : 'text-slate-400'
            }`}
        >
          <User size={24} />
          <span className="text-xs mt-1">Profile</span>
        </button>
      </div>
    </nav>
  );
}
