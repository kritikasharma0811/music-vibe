import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center h-full w-full">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="w-12 h-12 border-4 border-t-[var(--color-primary-cyan)] border-r-[var(--color-primary-purple)] border-b-transparent border-l-transparent rounded-full neon-glow"
      />
    </div>
  );
};

export default LoadingSpinner;
