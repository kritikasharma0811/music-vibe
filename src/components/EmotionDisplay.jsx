import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EmotionBadge from './EmotionBadge.jsx';
import GlassCard from './GlassCard.jsx';
import NeonText from './NeonText.jsx';
import MusicVisualizer from './MusicVisualizer.jsx';

const EmotionDisplay = ({ currentEmotion, confidence, isModelsLoaded }) => {
  return (
    <GlassCard className="w-full max-w-sm flex flex-col items-center justify-center min-h-[200px]">
      <NeonText text="Current Mood" as="h3" className="text-xl font-bold mb-6" color="pink" />
      
      {!isModelsLoaded ? (
        <div className="text-gray-400 animate-pulse text-sm">Loading AI Models...</div>
      ) : (
        <AnimatePresence mode="wait">
          {currentEmotion ? (
            <motion.div
              key={currentEmotion}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center"
            >
              <EmotionBadge emotion={currentEmotion} confidence={confidence} />
              
              <div className="mt-8 mb-2 text-sm text-gray-400">Curating music for your mood...</div>
              <MusicVisualizer isPlaying={true} />
            </motion.div>
          ) : (
            <motion.div
              key="waiting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-gray-400 text-sm text-center"
            >
              Start the camera to detect your mood
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </GlassCard>
  );
};

export default EmotionDisplay;
