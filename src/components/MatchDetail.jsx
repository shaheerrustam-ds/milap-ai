import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';

function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  useEffect(() => {
    const handler = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return size;
}

export default function MatchDetail({ match, uploadedImage, reunified, onVerify, onBack }) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const { width, height } = useWindowSize();

  useEffect(() => {
    if (reunified) {
      setShowConfetti(true);
      const t = setTimeout(() => setShowConfetti(false), 7000);
      return () => clearTimeout(t);
    }
  }, [reunified]);

  const handleVerify = async () => {
    setVerifying(true);
    await new Promise(r => setTimeout(r, 1500));
    setVerifying(false);
    onVerify();
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 7000);
  };

  if (!match) return null;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Confetti */}
      {showConfetti && (
        <Confetti
          width={width}
          height={height}
          numberOfPieces={300}
          recycle={false}
          colors={['#1E3A8A', '#F59E0B', '#10B981', '#FBBF24', '#60A5FA', '#34D399']}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <AnimatePresence mode="wait">
          {reunified ? (
            <motion.div
              key="reunified"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div
                className="text-6xl mb-3"
                animate={{ scale: [1, 1.2, 1], rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                🎉
              </motion.div>
              <h2 className="font-poppins font-bold text-3xl text-green-600 mb-2">
                Brought Home!
              </h2>
              <p className="urdu-text text-lg font-urdu text-green-700">
                خوش آمدید گھر واپس — مبارکباد!
              </p>
              <p className="font-inter text-gray-500 mt-2">
                This reunion has been logged and families have been notified.
              </p>
            </motion.div>
          ) : (
            <motion.div key="detail">
              <h2 className="font-poppins font-bold text-3xl text-navy-800 mb-2">
                Match Details
              </h2>
              <p className="text-gray-500 font-inter">
                Review the match and verify if this is the person you are looking for.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className={`bg-white rounded-3xl overflow-hidden border-2 shadow-2xl ${
          reunified ? 'border-green-400' : 'border-gold-400'
        }`}
        style={reunified ? { boxShadow: '0 0 40px rgba(52, 211, 153, 0.3)' } : {}}
      >
        {/* Header band */}
        <div className={`px-6 py-4 flex items-center justify-between ${
          reunified
            ? 'bg-gradient-to-r from-green-500 to-emerald-400'
            : 'bg-gradient-to-r from-navy-800 to-blue-600'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`px-3 py-1 rounded-full text-xs font-poppins font-bold ${
              reunified ? 'bg-white/20 text-white' : 'bg-gold-500/80 text-white'
            }`}>
              {reunified ? '✓ REUNITED' : `${match.confidence}% MATCH`}
            </div>
          </div>
          <span className="text-white/70 font-mono text-xs">{match.id}</span>
        </div>

        {/* Photo comparison */}
        <div className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Query photo */}
            <div className="text-center">
              <div className="rounded-2xl overflow-hidden border-2 border-gray-100 mb-2 aspect-square flex items-center justify-center bg-gray-50">
                <img
                  src={uploadedImage?.url}
                  alt="Query"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-inter text-xs text-gray-400">Uploaded Photo</p>
            </div>

            {/* Match photo */}
            <div className="text-center relative">
              <div className={`rounded-2xl overflow-hidden border-2 mb-2 aspect-square flex items-center justify-center ${
                reunified ? 'border-green-300' : 'border-gold-300'
              }`}>
                <img
                  src={match.photo}
                  alt={match.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-inter text-xs text-gray-400">Found Person Record</p>
              {reunified && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm shadow-lg">
                  ✓
                </div>
              )}
            </div>
          </div>

          {/* Match details */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <span className="text-xl">👤</span>
              <div>
                <p className="font-inter text-xs text-gray-400">Name</p>
                <p className="font-poppins font-bold text-navy-800">{match.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <span className="text-xl">🎂</span>
              <div>
                <p className="font-inter text-xs text-gray-400">Current Age</p>
                <p className="font-poppins font-bold text-navy-800">{match.ageNow} years old</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <span className="text-xl">🏠</span>
              <div>
                <p className="font-inter text-xs text-gray-400">Shelter / Organization</p>
                <p className="font-poppins font-bold text-navy-800">{match.shelterName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <span className="text-xl">📍</span>
              <div>
                <p className="font-inter text-xs text-gray-400">Location</p>
                <p className="font-poppins font-bold text-navy-800">{match.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <span className="text-xl">📞</span>
              <div>
                <p className="font-inter text-xs text-gray-400">Contact</p>
                <a
                  href={`tel:${match.contact}`}
                  className="font-poppins font-bold text-blue-600 hover:underline"
                >
                  {match.contact}
                </a>
              </div>
            </div>
          </div>

          {/* Similarity visualization */}
          <div className="mt-5 p-4 bg-navy-800/5 rounded-2xl">
            <div className="flex justify-between items-center mb-2">
              <span className="font-inter text-sm text-gray-600">Match Confidence</span>
              <span className="font-poppins font-bold text-navy-800">{match.confidence}%</span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${match.confidence}%` }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-400"
              />
            </div>
            <p className="font-inter text-xs text-gray-400 mt-2">
              Based on cosine similarity of 128-dimensional face descriptors
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="px-6 pb-6">
          {!reunified ? (
            <button
              onClick={handleVerify}
              disabled={verifying}
              className="btn-gold w-full px-6 py-4 rounded-xl text-lg"
            >
              {verifying ? (
                <span className="flex items-center justify-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying Reunion…
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  🏠 Verify Reunion — Brought Home
                </span>
              )}
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center"
            >
              <p className="font-poppins font-bold text-green-700 text-lg mb-1">
                🎊 Reunion Verified Successfully!
              </p>
              <p className="font-inter text-green-600 text-sm">
                Status updated to <strong>"Brought Home"</strong>. Shelter has been notified.
              </p>
              <p className="urdu-text text-sm font-urdu text-green-600 mt-2">
                پناہ گاہ کو مطلع کر دیا گیا ہے
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Back */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-5"
      >
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-xl border-2 border-gray-200 font-poppins font-semibold text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all"
        >
          ← Back to Results
        </button>
      </motion.div>
    </div>
  );
}
