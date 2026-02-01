import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onLoaded: () => void;
}

const ICON_URL = "https://lausbangalos.com/wp-content/uploads/2025/04/algodao.png";

const Preloader: React.FC<PreloaderProps> = ({ onLoaded }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
      // Delay calling onLoaded slightly to allow exit animation to start
      setTimeout(onLoaded, 1000); 
    }, 3000); 

    return () => clearTimeout(timer);
  }, [onLoaded]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-primary"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Breathing Icon */}
          <motion.img
            src={ICON_URL}
            alt="Laus Bangalôs Icon"
            className="w-24 h-24 md:w-32 md:h-32"
            animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Quote */}
          <motion.p
            className="text-lg md:text-xl font-serif text-primary-foreground mt-8 tracking-wider"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
          >
            "Movido pela Lua. Guiado pela Natureza."
          </motion.p>

          {/* Circular Mask Exit */}
          <motion.div
            className="absolute inset-0 bg-primary"
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            exit={{ clipPath: 'circle(150% at 50% 50%)' }}
            transition={{ duration: 1.5, ease: [0.83, 0, 0.17, 1] }} // Cinematic ease
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;