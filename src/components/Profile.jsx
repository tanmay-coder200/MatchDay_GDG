import { useContext } from 'react';
import { UserContext } from '../context/UserContext.jsx';
import { AppContext } from '../context/AppContext.jsx';
import { User, Mail, Award, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Profile() {
  const { user, logoutUser } = useContext(UserContext);
  const { posts } = useContext(AppContext);

  const userPosts = posts.filter((p) => p.name === user?.fullName);

  const handleLogout = () => {
    logoutUser();
    window.location.reload();
  };

  return (
    <div className="px-4">
      {user ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-emerald-500 rounded-full p-4">
                <User size={40} className="text-slate-900" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-100 mb-1">
              {user.fullName}
            </h2>
            <p className="text-slate-400 mb-4">{user.gender}</p>
            {user.email && (
              <div className="flex items-center justify-center gap-2 text-slate-300 text-sm">
                <Mail size={16} />
                <span>{user.email}</span>
              </div>
            )}
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-100 mb-4">Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-emerald-400">
                  {userPosts.length}
                </div>
                <p className="text-sm text-slate-400">Posts Created</p>
              </div>
              <div className="bg-slate-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-sky-400">
                  {userPosts.filter((p) => p.role === 'solo').length}
                </div>
                <p className="text-sm text-slate-400">Solo Posts</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-100 mb-4">
              Your Recent Posts
            </h3>
            {userPosts.length === 0 ? (
              <p className="text-slate-400 text-center py-4">
                No posts yet. Start by creating one!
              </p>
            ) : (
              <div className="space-y-3">
                {userPosts.slice(0, 5).map((post) => (
                  <div key={post.id} className="bg-slate-700 rounded-lg p-3">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-slate-100">
                        {post.sport}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          post.role === 'solo'
                            ? 'bg-sky-500/20 text-sky-400'
                            : 'bg-emerald-500/20 text-emerald-400'
                        }`}
                      >
                        {post.role === 'solo' ? 'Looking' : 'Hosting'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">
                      {post.skillLevel} • {post.description?.slice(0, 40)}...
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-red-500 hover:bg-red-600 text-slate-100 font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <LogOut size={18} />
            Logout
          </motion.button>
        </motion.div>
      ) : (
        <div className="text-center py-12">
          <p className="text-slate-400">Please log in to see your profile</p>
        </div>
      )}
    </div>
  );
}
