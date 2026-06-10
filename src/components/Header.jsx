import { motion } from 'framer-motion';

export default function Header({ onWhatsApp }) {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white/80 backdrop-blur-md border-b border-navy-800/10 sticky top-0 z-40 shadow-sm"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-navy-800 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <svg viewBox="0 0 40 40" className="w-7 h-7">
                <path
                  d="M20 32 C20 32 6 22 6 13.5 C6 8.7 10 5 14.5 6.2 C16.7 6.8 18.8 8.2 20 10 C21.2 8.2 23.3 6.8 25.5 6.2 C30 5 34 8.7 34 13.5 C34 22 20 32 20 32Z"
                  fill="#F59E0B"
                />
                <circle cx="16" cy="15" r="3.5" fill="#1E3A8A" opacity="0.75" />
                <circle cx="24" cy="15" r="3.5" fill="#1E3A8A" opacity="0.75" />
                <circle cx="15" cy="14" r="1" fill="white" />
                <circle cx="23" cy="14" r="1" fill="white" />
              </svg>
            </div>
            <div>
              <h1 className="font-poppins font-bold text-navy-800 text-xl leading-tight">
                Milap<span className="text-gold-500"> AI</span>
              </h1>
              <p className="text-xs text-gray-500 font-inter leading-none">Bringing Families Together</p>
            </div>
          </div>

          {/* Center tagline - hidden on mobile */}
          <div className="hidden md:flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-gray-600 font-inter">
              <span className="urdu-text text-sm font-urdu">لاپتہ افراد کی واپسی</span>
            </span>
          </div>

          {/* WhatsApp Demo Button */}
          <button
            onClick={onWhatsApp}
            className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-xl font-poppins font-semibold text-sm transition-all hover:bg-[#20BA5A] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            WhatsApp Bot Demo
          </button>
        </div>
      </div>
    </motion.header>
  );
}
