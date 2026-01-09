import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { UserContext } from '../context/UserContext.jsx';
import Header from './Header.jsx';
import BottomNavigation from './BottomNavigation.jsx';
import Feed from './Feed.jsx';
import TournamentBoard from './TournamentBoard.jsx';
import Profile from './Profile.jsx';
import LandingPage from './LandingPage.jsx';
import PostModal from './PostModal.jsx';

export default function Layout() {
  const { currentView, isLoading } = useContext(AppContext);
  const { isLoggedIn } = useContext(UserContext);
  const [showLanding, setShowLanding] = useState(!isLoggedIn);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-slate-100 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-emerald-500 mb-4 mx-auto" />
          <p>Loading MatchDay...</p>
        </div>
      </div>
    );
  }

  if (showLanding) {
    return <LandingPage onContinue={() => setShowLanding(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
      <Header />

      <main className={currentView === 'feed' ? '' : 'pb-24 pt-4 max-w-md mx-auto'}>
        {currentView === 'feed' && <Feed />}
        {currentView === 'tournaments' && <TournamentBoard />}
        {currentView === 'profile' && <Profile />}
      </main>

      <BottomNavigation />
      <PostModal />
    </div>
  );
}
