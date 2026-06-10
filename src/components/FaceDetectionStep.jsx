import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { detectFace, drawFaceDetection, descriptorToFaceId } from '../utils/faceUtils.js';

const SCAN_MESSAGES = [
  'Initializing facial geometry engine…',
  'Mapping 68 facial landmarks…',
  'Extracting biometric features…',
  'Computing 128-dimensional descriptor…',
  'Generating Face ID…',
];

export default function FaceDetectionStep({ imageData, onFaceDetected, onBack }) {
  const [phase, setPhase] = useState('loading');
  const [scanMsg, setScanMsg] = useState(SCAN_MESSAGES[0]);
  const [scanProgress, setScanProgress] = useState(0);
  const [detection, setDetection] = useState(null);
  const [faceId, setFaceId] = useState('');

  const imgRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const detectionRef = useRef(null);

  const runDetection = useCallback(async () => {
    if (!imgRef.current) return;
    setPhase('scanning');

    let msgIdx = 0;
    const msgInterval = setInterval(() => {
      msgIdx = Math.min(msgIdx + 1, SCAN_MESSAGES.length - 1);
      setScanMsg(SCAN_MESSAGES[msgIdx]);
    }, 550);

    const startTime = Date.now();
    const animProgress = () => {
      const elapsed = Date.now() - startTime;
      const p = Math.min(elapsed / 2800, 1);
      setScanProgress(p);
      if (canvasRef.current && imgRef.current && detectionRef.current) {
        drawFaceDetection(canvasRef.current, imgRef.current, detectionRef.current, p);
      }
      if (p < 1) {
        animFrameRef.current = requestAnimationFrame(animProgress);
      }
    };
    animFrameRef.current = requestAnimationFrame(animProgress);

    try {
      const result = await detectFace(imgRef.current);
      if (!result) {
        clearInterval(msgInterval);
        cancelAnimationFrame(animFrameRef.current);
        setPhase('error');
        return;
      }
      detectionRef.current = result;
      setDetection(result);
      const id = descriptorToFaceId(result.descriptor);
      setFaceId(id);

      await new Promise(r => setTimeout(r, 2800));
      clearInterval(msgInterval);
      cancelAnimationFrame(animFrameRef.current);

      if (canvasRef.current && imgRef.current) {
        drawFaceDetection(canvasRef.current, imgRef.current, result, 1);
      }
      setScanProgress(1);
      setPhase('done');
    } catch (err) {
      console.warn('Detection error:', err);
      clearInterval(msgInterval);
      cancelAnimationFrame(animFrameRef.current);
      setPhase('error');
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(runDetection, 600);
    return () => {
      clearTimeout(timer);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleContinue = () => {
    if (!detection) return;
    onFaceDetected({ ...detection, faceId, descriptor: detection.descriptor });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
        <h2 className="font-poppins font-bold text-3xl text-navy-800 mb-2">Face Analysis</h2>
        <p className="text-gray-500 font-inter">
          AI mapping 68 facial landmarks and generating a unique biometric identifier.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        {/* Image with canvas overlay */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative rounded-2xl overflow-hidden border-2 border-navy-800/10 shadow-xl bg-gray-900"
          style={{ minHeight: 260 }}
        >
          {imageData?.url && (
            <img
              ref={imgRef}
              src={imageData.url}
              alt="Analyzing"
              crossOrigin="anonymous"
              className="w-full h-auto max-h-80 object-contain"
            />
          )}
          <canvas ref={canvasRef} className="face-canvas" />

          {/* Scanning line */}
          {phase === 'scanning' && (
            <div
              className="scan-line"
              style={{ position: 'absolute', top: `${scanProgress * 100}%`, left: 0, width: '100%', height: '3px', background: 'linear-gradient(90deg, transparent 0%, #00ff88 50%, transparent 100%)', boxShadow: '0 0 10px #00ff88', pointerEvents: 'none' }}
            />
          )}

          {/* Corner brackets */}
          {[
            { top: 8, left: 8, borderTop: '2px solid #00ff88', borderLeft: '2px solid #00ff88' },
            { top: 8, right: 8, borderTop: '2px solid #00ff88', borderRight: '2px solid #00ff88' },
            { bottom: 8, left: 8, borderBottom: '2px solid #00ff88', borderLeft: '2px solid #00ff88' },
            { bottom: 8, right: 8, borderBottom: '2px solid #00ff88', borderRight: '2px solid #00ff88' },
          ].map((style, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="absolute w-5 h-5 rounded-sm"
              style={{ ...style, position: 'absolute' }}
            />
          ))}
        </motion.div>

        {/* Status Panel */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-4">
          <div className="bg-gray-900 rounded-2xl p-5 border border-green-400/20">
            <div className="flex items-center gap-2 mb-3">
              <div className={`w-2 h-2 rounded-full ${phase === 'done' ? 'bg-green-400' : phase === 'error' ? 'bg-red-400' : 'bg-green-400 animate-pulse'}`} />
              <span className="text-green-400 font-inter text-xs font-medium uppercase tracking-wider">
                {phase === 'done' ? 'Analysis Complete' : phase === 'error' ? 'Detection Failed' : 'Analyzing…'}
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={scanMsg}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-gray-300 font-inter text-sm"
              >
                {scanMsg}
              </motion.p>
            </AnimatePresence>
            <div className="mt-4 h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-400 to-emerald-300 rounded-full"
                style={{ width: `${scanProgress * 100}%` }}
              />
            </div>
          </div>

          {/* Landmark counts */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Jaw Points', count: 17, icon: '〰' },
              { label: 'Eye Points', count: 12, icon: '👁' },
              { label: 'Nose Points', count: 9, icon: '•' },
              { label: 'Mouth Points', count: 20, icon: '◡' },
            ].map(({ label, count, icon }, i) => (
              <motion.div
                key={label}
                animate={{ opacity: scanProgress > (i / 4) * 0.7 ? 1 : 0.3 }}
                className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{icon}</span>
                  <div>
                    <p className="font-inter text-xs text-gray-400">{label}</p>
                    <p className="font-poppins font-bold text-navy-800 text-sm">
                      {scanProgress > (i / 4) * 0.7 ? count : '…'}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Face ID */}
          <AnimatePresence>
            {phase === 'done' && faceId && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="face-id-chip rounded-2xl p-4"
              >
                <p className="text-gold-400 font-inter text-xs font-medium uppercase tracking-widest mb-2">
                  🔐 Biometric Face ID
                </p>
                <p className="text-white font-mono text-xl font-bold tracking-wider">{faceId}</p>
                <p className="text-blue-300/60 font-inter text-xs mt-2">
                  128-dimensional descriptor · Unique identifier generated
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error state */}
          {phase === 'error' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <p className="font-poppins font-semibold text-amber-800">😔 Face not clearly detected</p>
              <p className="font-inter text-sm text-amber-700 mt-1">Please go back and upload a clearer photo.</p>
            </motion.div>
          )}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex gap-3 mt-6">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-xl border-2 border-gray-200 font-poppins font-semibold text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all"
        >
          ← Back
        </button>
        <button
          onClick={handleContinue}
          disabled={phase !== 'done'}
          className="flex-1 btn-primary px-6 py-3 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {phase === 'done' ? 'Continue to Age Progression →' : 'Analyzing…'}
        </button>
      </motion.div>
    </div>
  );
}
