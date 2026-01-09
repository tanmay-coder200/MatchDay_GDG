import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import OnboardingModal from './OnboardingModal.jsx';

export default function LandingPage({ onContinue }) {
  const [showModal, setShowModal] = useState(false);

  const handleGetStarted = () => {
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    onContinue();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex justify-center mb-6"
        >
          <div className="bg-emerald-500 rounded-full p-4">
            <Zap size={48} className="text-slate-900" />
          </div>
        </motion.div>

        <h1 className="text-4xl font-bold mb-4 text-emerald-400">MatchDay</h1>
        <p className="text-xl text-slate-300 mb-2">Find Games Near You</p>
        <p className="text-sm text-slate-400 max-w-xs mx-auto">
          Connect with athletes, find nearby games, and start playing today
        </p>
      </motion.div>

      <motion.button
        onClick={handleGetStarted}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold py-3 px-12 rounded-full text-lg shadow-lg transition-all"
      >
        Get Started
      </motion.button>

      {showModal && <OnboardingModal onClose={handleModalClose} />}
    </div>
  );
}
