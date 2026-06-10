import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { foundPersons } from '../data/foundPersons.js';
import { findTopMatches, generateDemoQueryDescriptor } from '../utils/similarity.js';

const SEARCH_MESSAGES = [
  'Querying national shelter database…',
  'Running cosine similarity on 40 records…',
  'Ranking matches by confidence score…',
  'Applying landmark weight filters…',
  'Preparing top matches…',
];

function MatchCard({ person, isTop, index, onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.15, duration: 0.5, type: 'spring', stiffness: 280, damping: 24 }}
      className={`match-card ${isTop ? 'top-match' : ''} rounded-2xl p-5 cursor-pointer`}
      onClick={() => onSelect(person)}
      whileHover={{ y: -4 }}
    >
      {isTop && (
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-gold-500 text-lg">⭐</span>
          <span className="font-poppins font-semibold text-gold-600 text-xs uppercase tracking-wider">Top Match</span>
        </div>
      )}

      <div className="flex items-start gap-4">
        <div className="relative flex-shrink-0">
          <img
            src={person.photo}
            alt={person.name}
            className="w-16 h-16 rounded-xl object-cover border-2 border-gray-100"
          />
          {isTop && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">1</span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <h3 className="font-poppins font-bold text-navy-800 text-base leading-tight">{person.name}</h3>
              <p className="font-inter text-gray-500 text-sm mt-0.5">Age {person.ageNow} · {person.location}</p>
            </div>
            <span
              className={`font-poppins font-bold text-sm px-3 py-1 rounded-full border flex-shrink-0 ${
                person.confidence >= 85
                  ? 'bg-green-100 text-green-700 border-green-200'
                  : person.confidence >= 70
                  ? 'bg-amber-100 text-amber-700 border-amber-200'
                  : 'bg-blue-100 text-blue-700 border-blue-200'
              }`}
            >
              {person.confidence}% match
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21l19.5-9-19.5-9v7l15 2-15 2z" />
            </svg>
            <p className="font-inter text-gray-500 text-xs truncate">{person.shelterName}</p>
          </div>

          <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${person.confidence}%` }}
              transition={{ delay: index * 0.15 + 0.3, duration: 0.8, ease: 'easeOut' }}
              className={`h-full rounded-full ${
                isTop
                  ? 'bg-gradient-to-r from-gold-500 to-gold-400'
                  : 'bg-gradient-to-r from-navy-800 to-blue-500'
              }`}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-1 text-navy-800 text-sm font-poppins font-semibold">
        <motion.span whileHover={{ x: 3 }} className="flex items-center gap-1">
          View Details
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </motion.span>
      </div>
    </motion.div>
  );
}

export default function SearchStep({ faceDetection, matches, onMatchesFound, onSelectMatch, onBack, showToast }) {
  const [phase, setPhase] = useState(matches.length > 0 ? 'done' : 'idle');
  const [currentMsg, setCurrentMsg] = useState('');
  const [searchProgress, setSearchProgress] = useState(0);
  const [recordsProcessed, setRecordsProcessed] = useState(0);

  const handleSearch = useCallback(async () => {
    setPhase('searching');
    setSearchProgress(0);
    setRecordsProcessed(0);

    for (let i = 0; i < SEARCH_MESSAGES.length; i++) {
      setCurrentMsg(SEARCH_MESSAGES[i]);
      const p = (i + 1) / SEARCH_MESSAGES.length;
      setSearchProgress(p);
      setRecordsProcessed(Math.floor(p * 40));
      await new Promise(r => setTimeout(r, 580));
    }

    let queryDescriptor = faceDetection?.descriptor;
    if (!queryDescriptor || queryDescriptor.length !== 128) {
      queryDescriptor = generateDemoQueryDescriptor(foundPersons);
    }

    const topMatches = findTopMatches(queryDescriptor, foundPersons, 3);

    if (!topMatches.length) {
      setPhase('none');
      return;
    }

    onMatchesFound(topMatches);
    setPhase('done');
  }, [faceDetection, onMatchesFound]);

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
        <h2 className="font-poppins font-bold text-3xl text-navy-800 mb-2">Search Matches</h2>
        <p className="text-gray-500 font-inter">
          Compare face descriptor against the database of found persons across Pakistan.
        </p>
      </motion.div>

      {/* Idle state */}
      {phase === 'idle' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-navy-800 to-blue-600 flex items-center justify-center shadow-2xl shadow-navy-800/20 animate-float">
            <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <h3 className="font-poppins font-bold text-2xl text-navy-800 mb-2">Ready to Search</h3>
          <p className="font-inter text-gray-500 mb-2">
            Face ID <code className="bg-gray-100 px-2 py-0.5 rounded font-mono text-navy-800 text-sm">{faceDetection?.faceId || 'loaded'}</code> will be compared against 40 records.
          </p>
          <p className="font-inter text-gray-400 text-sm mb-8">
            Using cosine similarity on 128-dimensional face descriptors
          </p>
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Records', val: '40', icon: '📋' },
              { label: 'Dimensions', val: '128-d', icon: '🔢' },
              { label: 'Algorithm', val: 'Cosine', icon: '⚙️' },
            ].map(({ label, val, icon }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3">
                <p className="text-xl mb-1">{icon}</p>
                <p className="font-poppins font-bold text-navy-800">{val}</p>
                <p className="font-inter text-xs text-gray-400">{label}</p>
              </div>
            ))}
          </div>
          <button onClick={handleSearch} className="btn-primary px-10 py-4 rounded-xl text-lg w-full font-poppins">
            🔍 Search Database
          </button>
        </motion.div>
      )}

      {/* Searching */}
      {phase === 'searching' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gray-900 rounded-3xl p-8 text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <motion.div className="absolute inset-0 rounded-full border-4 border-blue-500" animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }} />
            <motion.div className="absolute inset-3 rounded-full border-2 border-gold-500" animate={{ rotate: -360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} />
            <div className="absolute inset-6 rounded-full bg-green-400/20 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={currentMsg}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="text-green-400 font-inter text-sm mb-4"
            >
              {currentMsg}
            </motion.p>
          </AnimatePresence>
          <div className="w-full bg-gray-700 rounded-full h-2 mb-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-green-400 rounded-full"
              style={{ width: `${searchProgress * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-gray-500 font-inter text-xs">{recordsProcessed} / 40 records processed</p>
        </motion.div>
      )}

      {/* Results */}
      {phase === 'done' && matches.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-poppins font-bold text-navy-800 text-lg">Top {matches.length} Matches Found</h3>
            <span className="bg-green-100 text-green-700 font-inter text-xs font-semibold px-3 py-1 rounded-full">✓ Search Complete</span>
          </div>
          <div className="flex flex-col gap-4">
            {matches.map((person, i) => (
              <MatchCard key={person.id} person={person} isTop={i === 0} index={i} onSelect={onSelectMatch} />
            ))}
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-6 p-4 bg-amber-50 border border-amber-100 rounded-2xl text-center">
            <p className="font-inter text-amber-700 text-sm">💡 Click any card to view full details and verify the match</p>
          </motion.div>
          <div className="mt-4">
            <button onClick={handleSearch} className="text-sm font-inter text-gray-400 hover:text-navy-800 transition-colors underline">
              🔄 Run search again
            </button>
          </div>
        </motion.div>
      )}

      {/* No matches */}
      {phase === 'none' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="font-poppins font-bold text-navy-800 text-xl mb-2">No Matches Found</h3>
          <p className="font-inter text-gray-500 mb-2">No matching records found in the current database.</p>
          <p className="font-inter text-gray-400 text-sm mb-6">Try again or expand your search to other databases.</p>
          <button onClick={handleSearch} className="btn-primary px-8 py-3 rounded-xl font-poppins">🔄 Search Again</button>
        </motion.div>
      )}

      {phase !== 'searching' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
          <button onClick={onBack} className="px-6 py-3 rounded-xl border-2 border-gray-200 font-poppins font-semibold text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all">
            ← Back
          </button>
        </motion.div>
      )}
    </div>
  );
}
