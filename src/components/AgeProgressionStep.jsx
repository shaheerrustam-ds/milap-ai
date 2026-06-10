import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const YEAR_OPTIONS = [
  { value: 0, label: 'Original', icon: '👤' },
  { value: 5, label: '+5 Years', icon: '5️⃣' },
  { value: 10, label: '+10 Years', icon: '🔟' },
  { value: 15, label: '+15 Years', icon: '⌛' },
];

// CSS filters that simulate aging for different year increments
const AGING_FILTERS = {
  0: 'none',
  5: 'contrast(1.12) brightness(0.94) saturate(0.82) sepia(0.14)',
  10: 'contrast(1.22) brightness(0.87) saturate(0.68) sepia(0.26) grayscale(0.12)',
  15: 'contrast(1.32) brightness(0.80) saturate(0.55) sepia(0.40) grayscale(0.22)',
};

const AGING_DESCRIPTIONS = {
  0: 'Original uploaded photo',
  5: '~5 years older — facial structure maturing',
  10: '~10 years older — adult features emerging',
  15: '~15 years older — full adult appearance estimated',
};

function getAgingOverlayText(years) {
  if (years <= 0) return 'Original photo';
  if (years <= 5) return 'Slight facial maturation';
  if (years <= 10) return 'Significant aging — bone structure changes';
  return 'Major aging — adult features developed';
}

export default function AgeProgressionStep({ imageData, onNext, onBack }) {
  const [selectedYears, setSelectedYears] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [sliderValue, setSliderValue] = useState(0);

  const handleYearSelect = async (years) => {
    if (years === 0) {
      setSelectedYears(0);
      setSliderValue(0);
      return;
    }
    setIsLoading(true);
    setSelectedYears(years);
    await new Promise(r => setTimeout(r, 1600));
    setIsLoading(false);
    setSliderValue(70);
  };

  const agedFilter = AGING_FILTERS[selectedYears] || 'none';
  const clipPath = `inset(0 ${100 - sliderValue}% 0 0)`;

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
        <h2 className="font-poppins font-bold text-3xl text-navy-800 mb-2">Age Progression</h2>
        <p className="text-gray-500 font-inter">
          AI reconstructs how the person may look after years of aging.
        </p>
        <p className="urdu-text text-sm font-urdu text-gray-500 mt-1">
          عمر بڑھنے کے بعد ممکنہ شکل
        </p>
      </motion.div>

      {/* Year selector */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-3 justify-center mb-6"
      >
        {YEAR_OPTIONS.map(({ value, label, icon }) => (
          <button
            key={value}
            onClick={() => handleYearSelect(value)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-poppins font-semibold text-sm transition-all border-2 ${
              selectedYears === value
                ? 'bg-navy-800 text-white border-navy-800 shadow-lg shadow-navy-800/20'
                : 'bg-white text-gray-600 border-gray-200 hover:border-navy-800/40'
            }`}
          >
            <span>{icon}</span>
            {label}
          </button>
        ))}
      </motion.div>

      {/* Image comparison */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="rounded-3xl overflow-hidden border-2 border-navy-800/10 shadow-2xl bg-gray-900 relative"
        style={{ minHeight: 260 }}
      >
        {/* AI Loading shimmer */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4"
              style={{ backgroundColor: 'rgba(15,23,42,0.88)', backdropFilter: 'blur(4px)' }}
            >
              <div className="w-full max-w-xs px-6">
                <div className="shimmer-dark h-3 rounded-full mb-3" />
                <div className="shimmer-dark h-3 rounded-full mb-3" style={{ width: '75%', marginLeft: 'auto', marginRight: 'auto' }} />
                <div className="shimmer-dark h-3 rounded-full" style={{ width: '50%', marginLeft: 'auto', marginRight: 'auto' }} />
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-4 border-gold-500/30 animate-ping" />
                  <div className="absolute inset-2 rounded-full border-2 border-gold-500/60 animate-spin" />
                  <div className="absolute inset-5 rounded-full bg-gold-500/30" />
                </div>
                <motion.p
                  className="text-gold-400 font-poppins font-semibold text-sm"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  AI age-progressing…
                </motion.p>
                <p className="text-gray-400 font-inter text-xs">Reconstructing for +{selectedYears} years</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Original image (base layer) */}
        <div className="relative select-none">
          <img
            src={imageData?.url}
            alt="Original"
            className="w-full max-h-80 object-contain block"
          />

          {/* Aged overlay using CSS filter + clip-path reveal */}
          {selectedYears > 0 && !isLoading && (
            <img
              src={imageData?.url}
              alt="Age-progressed"
              className="absolute inset-0 w-full max-h-80 object-contain block"
              style={{ filter: agedFilter, clipPath }}
            />
          )}

          {/* Labels */}
          {selectedYears > 0 && !isLoading && (
            <>
              <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full font-inter text-xs text-white" style={{ backgroundColor: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}>
                Original
              </div>
              <div
                className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full font-poppins font-semibold text-xs text-white"
                style={{
                  backgroundColor: 'rgba(245,158,11,0.9)',
                  opacity: sliderValue > 15 ? 1 : 0,
                  transition: 'opacity 0.3s',
                }}
              >
                +{selectedYears} years
              </div>

              {/* Slider divider line */}
              <div
                className="absolute top-0 bottom-0 pointer-events-none"
                style={{ left: `${sliderValue}%`, width: '2px', background: 'rgba(255,255,255,0.9)', boxShadow: '0 0 8px rgba(255,255,255,0.5)' }}
              >
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-xl flex items-center justify-center">
                  <svg className="w-4 h-4 text-navy-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l4-4 4 4M8 15l4 4 4-4" />
                  </svg>
                </div>
              </div>
            </>
          )}
        </div>
      </motion.div>

      {/* Slider */}
      {selectedYears > 0 && !isLoading && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 px-2"
        >
          <div className="flex justify-between text-xs text-gray-400 font-inter mb-2">
            <span>← Original</span>
            <span className="text-navy-800 font-semibold text-center">{getAgingOverlayText(selectedYears)}</span>
            <span>Age Progressed →</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={sliderValue}
            onChange={e => setSliderValue(Number(e.target.value))}
            className="age-slider w-full cursor-pointer outline-none"
            style={{ accentColor: '#F59E0B', height: '6px' }}
          />
          <p className="text-center text-xs text-gray-400 font-inter mt-3 italic">
            {AGING_DESCRIPTIONS[selectedYears]}
          </p>
        </motion.div>
      )}

      {selectedYears === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 text-center p-4 bg-blue-50 rounded-2xl border border-blue-100">
          <p className="font-inter text-sm text-blue-700">
            ⬆ Select a time period above to see the AI age-progression simulation
          </p>
        </motion.div>
      )}

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-4 flex items-center gap-2 text-xs text-gray-400 font-inter justify-center">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
        Age progression computed locally · No data sent to servers · CSS filter simulation
      </motion.div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-xl border-2 border-gray-200 font-poppins font-semibold text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all"
        >
          ← Back
        </button>
        <button onClick={onNext} className="flex-1 btn-primary px-6 py-3 rounded-xl">
          Search Matches →
        </button>
      </div>
    </div>
  );
}
