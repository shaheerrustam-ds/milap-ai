import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import StepIndicator from './components/StepIndicator';
import UploadStep from './components/UploadStep';
import FaceDetectionStep from './components/FaceDetectionStep';
import AgeProgressionStep from './components/AgeProgressionStep';
import SearchStep from './components/SearchStep';
import MatchDetail from './components/MatchDetail';
import WhatsAppModal from './components/WhatsAppModal';
import Toast from './components/Toast';
import Header from './components/Header';
import Footer from './components/Footer';

const STEPS = ['Upload Photo', 'Face Analysis', 'Age Progression', 'Find Matches', 'Reunite'];

const pageVariants = {
  initial: { opacity: 0, x: 40, scale: 0.98 },
  animate: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, x: -40, scale: 0.98, transition: { duration: 0.25 } },
};

export default function App() {
  const [step, setStep] = useState(0);
  const [uploadedImage, setUploadedImage] = useState(null); // { url, file, element }
  const [faceDetection, setFaceDetection] = useState(null); // { box, landmarks, descriptor, faceId }
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [toast, setToast] = useState(null);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [reunified, setReunified] = useState(false);

  const showToast = useCallback((msg, type = 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4500);
  }, []);

  const goNext = useCallback(() => setStep(s => Math.min(s + 1, STEPS.length - 1)), []);
  const goBack = useCallback(() => {
    setStep(s => {
      const prev = Math.max(s - 1, 0);
      if (prev < 4) setSelectedMatch(null);
      if (prev < 3) setMatches([]);
      if (prev < 2) setFaceDetection(null);
      if (prev < 1) setUploadedImage(null);
      return prev;
    });
  }, []);

  const handleImageUploaded = useCallback((imgData) => {
    setUploadedImage(imgData);
    setFaceDetection(null);
    setMatches([]);
    setSelectedMatch(null);
    setReunified(false);
    goNext();
  }, [goNext]);

  const handleFaceDetected = useCallback((detection) => {
    setFaceDetection(detection);
    goNext();
  }, [goNext]);

  const handleMatchesFound = useCallback((foundMatches) => {
    setMatches(foundMatches);
  }, []);

  const handleSelectMatch = useCallback((match) => {
    setSelectedMatch(match);
    setStep(4);
  }, []);

  const handleVerifyReunion = useCallback(() => {
    setReunified(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col hero-pattern relative overflow-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-navy-800 opacity-5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-gold-500 opacity-5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600 opacity-[0.02] blur-3xl" />
      </div>

      <Header onWhatsApp={() => setShowWhatsApp(true)} />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        {/* Step Indicator */}
        <StepIndicator steps={STEPS} currentStep={step} />

        {/* Step Content */}
        <div className="mt-8 relative">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="upload" {...pageVariants}>
                <UploadStep
                  onImageUploaded={handleImageUploaded}
                  showToast={showToast}
                />
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="detect" {...pageVariants}>
                <FaceDetectionStep
                  imageData={uploadedImage}
                  onFaceDetected={handleFaceDetected}
                  onBack={goBack}
                  showToast={showToast}
                />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="age" {...pageVariants}>
                <AgeProgressionStep
                  imageData={uploadedImage}
                  faceDetection={faceDetection}
                  onNext={goNext}
                  onBack={goBack}
                />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="search" {...pageVariants}>
                <SearchStep
                  faceDetection={faceDetection}
                  matches={matches}
                  onMatchesFound={handleMatchesFound}
                  onSelectMatch={handleSelectMatch}
                  onBack={goBack}
                  showToast={showToast}
                />
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="match" {...pageVariants}>
                <MatchDetail
                  match={selectedMatch}
                  uploadedImage={uploadedImage}
                  reunified={reunified}
                  onVerify={handleVerifyReunion}
                  onBack={goBack}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />

      {/* WhatsApp Modal */}
      <AnimatePresence>
        {showWhatsApp && (
          <WhatsAppModal onClose={() => setShowWhatsApp(false)} />
        )}
      </AnimatePresence>

      {/* Toast Notifications */}
      <AnimatePresence>
        {toast && (
          <Toast
            key={toast.msg}
            message={toast.msg}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
