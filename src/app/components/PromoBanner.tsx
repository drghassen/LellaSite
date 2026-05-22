import { motion } from "motion/react";
import { X, Sparkles } from "lucide-react";
import { useState } from "react";

export const PromoBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      exit={{ y: -100 }}
      className="relative bg-gradient-to-r from-violet-700 via-fuchsia-600 to-violet-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-center gap-2 text-sm md:text-base">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <p className="font-medium text-center">
            <span className="hidden sm:inline">Offre spéciale: </span>
            -20% sur la collection Printemps avec le code <span className="font-bold bg-white/20 px-2 py-0.5 rounded">SPRING20</span>
          </p>
          <Sparkles className="w-4 h-4 animate-pulse" />
        </div>
      </div>
      <button onClick={() => setIsVisible(false)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-white/20 rounded-full transition-colors" aria-label="Fermer">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};
