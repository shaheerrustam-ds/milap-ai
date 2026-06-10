import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="mt-auto bg-white/50 backdrop-blur-sm border-t border-navy-800/10 py-6"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-500 font-inter">
            <span>© 2026 Milap AI</span>
            <span className="text-gray-300">·</span>
            <span>All rights reserved</span>
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              All processing is local & private
            </span>
            <span>|</span>
            <span>
              <span className="urdu-text text-sm font-urdu text-gray-500">
                لاپتہ افراد · ملاپ
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span>Built with ❤️ for Pakistan</span>
            <span className="px-2 py-0.5 bg-navy-800/5 rounded text-navy-800 font-medium">v1.0.0</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
