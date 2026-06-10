import { motion } from 'framer-motion';

export default function StepIndicator({ steps, currentStep }) {
  return (
    <div className="relative">
      {/* Background connector line */}
      <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 hidden md:block" />
      
      {/* Filled connector */}
      <motion.div
        className="absolute top-5 left-0 h-0.5 bg-gradient-to-r from-navy-800 to-gold-500 hidden md:block"
        initial={{ width: '0%' }}
        animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />

      <div className="flex items-start justify-between relative">
        {steps.map((label, idx) => {
          const isDone = idx < currentStep;
          const isActive = idx === currentStep;
          const isFuture = idx > currentStep;

          return (
            <div key={label} className="flex flex-col items-center gap-2 flex-1">
              <motion.div
                initial={false}
                animate={{
                  scale: isActive ? 1.15 : 1,
                  backgroundColor: isDone
                    ? '#F59E0B'
                    : isActive
                    ? '#1E3A8A'
                    : '#E5E7EB',
                  borderColor: isDone
                    ? '#F59E0B'
                    : isActive
                    ? '#1E3A8A'
                    : '#D1D5DB',
                }}
                transition={{ duration: 0.3 }}
                className="relative w-10 h-10 rounded-full border-2 flex items-center justify-center z-10 shadow-sm"
              >
                {isDone ? (
                  <motion.svg
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </motion.svg>
                ) : (
                  <span
                    className={`text-sm font-poppins font-bold ${
                      isActive ? 'text-white' : 'text-gray-400'
                    }`}
                  >
                    {idx + 1}
                  </span>
                )}

                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-navy-800"
                    animate={{ scale: [1, 1.4, 1], opacity: [1, 0, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>

              <div className="hidden md:block text-center">
                <p
                  className={`text-xs font-poppins font-semibold leading-tight ${
                    isActive
                      ? 'text-navy-800'
                      : isDone
                      ? 'text-gold-600'
                      : 'text-gray-400'
                  }`}
                >
                  {label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
