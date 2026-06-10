import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loadFaceApi, detectFace } from '../utils/faceUtils.js';

export default function UploadStep({ onImageUploaded, showToast }) {
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [noFaceError, setNoFaceError] = useState(false);
  const inputRef = useRef(null);
  const imgRef = useRef(null);

  const processFile = useCallback(async (file) => {
    setNoFaceError(false);
    if (!file) return;
    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
      showToast('Invalid file type. Please upload a JPG or PNG image.', 'error');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      showToast('Image too large. Please use an image under 15MB.', 'error');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    setLoading(false);
  }, [showToast]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    processFile(e.dataTransfer.files[0]);
  }, [processFile]);

  const handleFileInput = useCallback((e) => {
    processFile(e.target.files[0]);
    e.target.value = '';
  }, [processFile]);

  const handleContinue = useCallback(async () => {
    if (!preview || !imgRef.current) return;
    setLoading(true);
    try {
      await loadFaceApi();
      const detection = await detectFace(imgRef.current);
      if (!detection) {
        setNoFaceError(true);
        setLoading(false);
        return;
      }
      setLoading(false);
      onImageUploaded({ url: preview, element: imgRef.current });
    } catch (err) {
      console.warn('Face detection error, proceeding in demo mode:', err.message);
      setLoading(false);
      onImageUploaded({ url: preview, element: imgRef.current });
    }
  }, [preview, onImageUploaded]);

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
        <h2 className="font-poppins font-bold text-3xl text-navy-800 mb-2">Upload a Photo</h2>
        <p className="text-gray-500 font-inter">Upload a clear photo of the missing person. Our AI will analyze facial features.</p>
        <p className="urdu-text text-base font-urdu text-gray-600 mt-2">گمشدہ شخص کی واضح تصویر اپ لوڈ کریں</p>
      </motion.div>

      {!preview && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className={`upload-zone pulsing rounded-3xl p-12 text-center cursor-pointer ${dragging ? 'dragging' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input ref={inputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" className="hidden" onChange={handleFileInput} />
          <motion.div animate={{ scale: dragging ? 1.1 : 1 }} className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-navy-800/10 to-blue-500/10 flex items-center justify-center">
              <svg className="w-10 h-10 text-navy-800/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
            </div>
            <div>
              <p className="font-poppins font-semibold text-navy-800 text-lg">{dragging ? 'Drop image here' : 'Drag & drop a photo'}</p>
              <p className="text-gray-400 font-inter text-sm mt-1">or <span className="text-blue-600 font-semibold">click to browse</span></p>
              <p className="text-gray-300 font-inter text-xs mt-3">JPG, PNG, WebP · Max 15MB</p>
            </div>
          </motion.div>
        </motion.div>
      )}

      <AnimatePresence>
        {preview && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
            <div className="rounded-3xl overflow-hidden border-2 border-navy-800/15 shadow-2xl bg-gray-50 relative">
              {loading && (
                <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-10 rounded-3xl">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-full animate-spin" style={{ border: '3px solid rgba(30,58,138,0.15)', borderTopColor: '#1E3A8A' }} />
                    <p className="font-poppins font-semibold text-navy-800 text-sm">Analyzing image…</p>
                  </div>
                </div>
              )}
              <div className="max-h-96 flex items-center justify-center overflow-hidden bg-gray-100">
                <img
                  ref={imgRef}
                  src={preview}
                  alt="Uploaded preview"
                  crossOrigin="anonymous"
                  className="max-h-96 w-auto object-contain"
                  onLoad={() => setLoading(false)}
                />
              </div>
            </div>

            <AnimatePresence>
              {noFaceError && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
                  <span className="text-3xl">😔</span>
                  <div>
                    <p className="font-poppins font-semibold text-amber-800">No face detected in this image</p>
                    <p className="font-inter text-sm text-amber-700 mt-1">Please upload a clear, well-lit photo where the face is clearly visible.</p>
                    <p className="urdu-text text-sm font-urdu text-amber-700 mt-1">براہ کرم ایک واضح تصویر اپ لوڈ کریں جہاں چہرہ صاف نظر آئے</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-3 mt-5">
              <button onClick={() => { setPreview(null); setNoFaceError(false); }} className="flex-1 px-6 py-3 rounded-xl border-2 border-gray-200 font-poppins font-semibold text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all">
                ← Try Again
              </button>
              <button onClick={handleContinue} disabled={loading} className="flex-1 btn-primary px-6 py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 rounded-full animate-spin" style={{ border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white' }} />
                    Analyzing…
                  </span>
                ) : 'Analyze Face →'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!preview && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-8 grid grid-cols-3 gap-4">
          {[
            { icon: '💡', tip: 'Good lighting', desc: 'Ensure face is well lit' },
            { icon: '🎯', tip: 'Face centered', desc: 'Keep face in frame center' },
            { icon: '📸', tip: 'High quality', desc: 'Use recent, clear photos' },
          ].map(item => (
            <div key={item.tip} className="text-center p-4 rounded-2xl bg-white/60 border border-gray-100">
              <div className="text-2xl mb-1">{item.icon}</div>
              <p className="font-poppins font-semibold text-navy-800 text-sm">{item.tip}</p>
              <p className="font-inter text-xs text-gray-400 mt-0.5">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
