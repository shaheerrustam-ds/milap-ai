import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CHAT_SCRIPT = [
  { id: 1, from: 'user', text: 'Hello, I am looking for my missing child.', delay: 0 },
  {
    id: 2,
    from: 'bot',
    text: 'السلام علیکم! ملاپ اے آئی میں خوش آمدید۔ آپ کی مدد کے لئے ہم حاضر ہیں۔',
    urduTranslation: 'Wa Alaikum Assalam! Welcome to Milap AI. We are here to help you.',
    delay: 1200,
  },
  {
    id: 3,
    from: 'bot',
    text: 'براہ کرم گمشدہ شخص کی تصویر بھیجیں۔',
    urduTranslation: 'Please send a photo of the missing person.',
    delay: 2500,
  },
  { id: 4, from: 'user', text: '[Photo of missing child sent]', delay: 4000, isPhoto: true },
  {
    id: 5,
    from: 'bot',
    text: 'تصویر موصول ہوئی۔ چہرے کا تجزیہ کیا جا رہا ہے…',
    urduTranslation: 'Photo received. Analyzing facial features…',
    delay: 5200,
  },
  {
    id: 6,
    from: 'bot',
    text: 'ہمارے ڈیٹا بیس میں 40 ریکارڈز سے موازنہ کیا جا رہا ہے…',
    urduTranslation: 'Comparing with 40 records in our database…',
    delay: 7000,
  },
  {
    id: 7,
    from: 'bot',
    text: 'میچ ملا! احمد رضا خان — ایدھی فاؤنڈیشن شیلٹر، کراچی۔ اعتماد: 91%',
    urduTranslation: 'Match found! Ahmed Raza Khan — Edhi Foundation Shelter, Karachi. Confidence: 91%',
    delay: 9000,
    isMatch: true,
  },
  {
    id: 8,
    from: 'bot',
    text: 'رابطہ نمبر: 555-333-111-21-92+\nپناہ گاہ کو مطلع کر دیا گیا ہے۔ اللہ آپ کی مدد کرے',
    urduTranslation: 'Contact: +92-21-111-333-555\nShelter has been notified. May Allah help you.',
    delay: 10500,
  },
];

function ChatBubble({ msg }) {
  const isUser = msg.from === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] flex items-center justify-center mr-2 flex-shrink-0 mt-auto text-white font-bold text-xs">
          AI
        </div>
      )}
      <div
        className={`max-w-xs px-4 py-2 shadow-sm ${
          isUser
            ? 'rounded-tl-2xl rounded-bl-2xl rounded-br-2xl'
            : 'rounded-tr-2xl rounded-bl-2xl rounded-br-2xl'
        } ${msg.isMatch ? 'border-l-4 border-[#25D366]' : ''}`}
        style={{ background: isUser ? '#DCF8C6' : 'white' }}
      >
        {msg.isPhoto ? (
          <div className="flex items-center gap-2 text-gray-500 italic text-sm">
            <span>📷</span>
            <span>Photo attached</span>
          </div>
        ) : (
          <>
            <p className={`text-sm text-gray-800 ${!isUser ? 'urdu-text font-urdu text-base leading-loose' : 'font-inter'}`}>
              {msg.text}
            </p>
            {msg.urduTranslation && (
              <p className="text-xs text-gray-400 mt-1 font-inter" style={{ direction: 'ltr', textAlign: 'left' }}>
                {msg.urduTranslation}
              </p>
            )}
          </>
        )}
        {isUser && (
          <div className="flex items-center justify-end gap-1 mt-0.5">
            <span className="text-xs text-gray-400">✓✓</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 5 }}
      className="flex items-center gap-2 mb-3"
    >
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] flex items-center justify-center text-white font-bold text-xs">
        AI
      </div>
      <div className="px-4 py-3 rounded-tr-2xl rounded-bl-2xl rounded-br-2xl shadow-sm" style={{ background: 'white' }}>
        <div className="flex gap-1 items-center">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
        </div>
      </div>
    </motion.div>
  );
}

export default function WhatsAppModal({ onClose }) {
  const [visibleMessages, setVisibleMessages] = useState([]);
  const [showTyping, setShowTyping] = useState(false);
  const [demoStarted, setDemoStarted] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const chatRef = useRef(null);
  const timerRefs = useRef([]);

  const startDemo = () => {
    setDemoStarted(true);
    setVisibleMessages([]);
    setShowTyping(false);

    let cumulativeDelay = 0;
    CHAT_SCRIPT.forEach((msg, i) => {
      const prevDelay = i === 0 ? 0 : CHAT_SCRIPT[i - 1].delay;
      const gap = msg.delay - prevDelay;
      cumulativeDelay += i === 0 ? 300 : gap;

      if (msg.from === 'bot') {
        const t1 = setTimeout(() => setShowTyping(true), cumulativeDelay);
        const t2 = setTimeout(() => {
          setShowTyping(false);
          setVisibleMessages(prev => [...prev, msg]);
        }, cumulativeDelay + 900);
        timerRefs.current.push(t1, t2);
      } else {
        const t = setTimeout(() => {
          setVisibleMessages(prev => [...prev, msg]);
        }, cumulativeDelay);
        timerRefs.current.push(t);
      }
    });
  };

  useEffect(() => {
    return () => timerRefs.current.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [visibleMessages, showTyping]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 30 }}
        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        className="w-full max-w-sm bg-white rounded-3xl overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* WhatsApp Header */}
        <div className="px-4 py-3 flex items-center gap-3" style={{ backgroundColor: '#128C7E' }}>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </button>
          <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-white text-sm" style={{ background: '#25D366' }}>
            MA
          </div>
          <div className="flex-1">
            <p className="font-poppins font-semibold text-white text-sm">Milap AI Bot</p>
            <p className="text-xs" style={{ color: '#b2dfdb' }}>Online · ملاپ اے آئی</p>
          </div>
          <div className="flex gap-3" style={{ color: 'rgba(255,255,255,0.7)' }}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
            </svg>
          </div>
        </div>

        {/* Chat area */}
        <div ref={chatRef} className="whatsapp-bg h-80 overflow-y-auto px-4 py-4 relative">
          {!demoStarted && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startDemo}
                className="btn-primary px-6 py-3 rounded-xl shadow-xl font-poppins font-semibold"
              >
                ▶ Start Demo Conversation
              </motion.button>
            </div>
          )}
          <AnimatePresence>
            {visibleMessages.map(msg => <ChatBubble key={msg.id} msg={msg} />)}
            {showTyping && <TypingIndicator key="typing" />}
          </AnimatePresence>
        </div>

        {/* Input bar */}
        <div className="px-3 py-2 flex items-center gap-2" style={{ backgroundColor: '#F0F0F0' }}>
          <div className="flex-1 bg-white rounded-full px-4 py-2 flex items-center gap-2 shadow-sm">
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 text-sm font-inter outline-none bg-transparent text-gray-700"
            />
          </div>
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md"
            style={{ backgroundColor: '#25D366' }}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>

        {/* Demo note */}
        <div className="bg-amber-50 border-t border-amber-100 px-4 py-2 text-center">
          <p className="font-inter text-xs text-amber-600">
            🔒 Demo mode · No real data transmitted · For investors only
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
