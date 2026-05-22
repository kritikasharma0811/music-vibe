import React from 'react';
import { motion } from 'framer-motion';

const MusicVisualizer = ({ isPlaying = true }) => {
  const bars = Array.from({ length: 20 });

  return (
    <div className="flex items-end space-x-1 h-16">
      {bars.map((_, i) => (
        <motion.div
          key={i}
          className="w-2 bg-gradient-to-t from-[var(--color-primary-purple)] to-[var(--color-primary-cyan)] rounded-t-sm"
          initial={{ height: 4 }}
          animate={{ 
            height: isPlaying ? [4, Math.random() * 40 + 10, 4] : 4 
          }}
          transition={{
            repeat: Infinity,
            duration: Math.random() * 0.5 + 0.3,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default MusicVisualizer;
