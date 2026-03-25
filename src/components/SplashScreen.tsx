"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // 1. Audio Integration: Jingle playback immediately on mount.
    const audio = new Audio('/exxen-jingle.mp3');
    // Volume at an elegant cinematic level (not jarring)
    audio.volume = 0.6;
    audio.play().catch((e) => {
      console.log('Framer Motion: Autoplay audio deferred by browser interaction policy.', e);
    });

    // 2. Hide Splash Sequence: Matches the 3.8s total cinematic duration.
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFCC04] overflow-hidden"
        >
          {/* Phase 2: The Cinematic Zoom-Through (Scale to 150x) */}
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 150 }}
            transition={{
              delay: 2.2, // Phase 1 holds the view for 2.2s
              duration: 1.4, // Phase 2 zoom takes 1.4s
              ease: [0.64, 0, 0.08, 1], // Custom aggressive fast-out slow-in curve
            }}
            className="flex items-center justify-center origin-center bg-[#231F20] rounded-sm border-[0.5px] border-[#FFCC04]/30 px-8 py-6"
            style={{ width: 'fit-content' }}
          >
            {/* Phase 1: Pure Zero-Glow Finish Logo */}
            <Image 
              src="/input_file_0.png" 
              alt="Exxen Resmi Logo" 
              width={500} 
              height={160} 
              priority
              quality={100}
              className="w-[280px] md:w-[500px] h-auto object-contain"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
