import React from 'react';
import { motion } from 'framer-motion';

const emotionColors = {
  happy: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
  sad: 'bg-blue-500/20 text-blue-400 border-blue-500/50',
  angry: 'bg-red-500/20 text-red-400 border-red-500/50',
  relaxed: 'bg-green-500/20 text-green-400 border-green-500/50',
  neutral: 'bg-gray-500/20 text-gray-400 border-gray-500/50',
  surprised: 'bg-purple-500/20 text-purple-400 border-purple-500/50',
};

const EmotionBadge = ({ emotion = 'neutral', confidence = 100 }) => {
  const colorClass = emotionColors[emotion.toLowerCase()] || emotionColors.neutral;

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center px-3 py-1 rounded-full border backdrop-blur-sm ${colorClass}`}
    >
      <span className="capitalize font-semibold text-sm">{emotion}</span>
      {confidence && <span className="ml-2 text-xs opacity-75">{Math.round(confidence)}%</span>}
    </motion.div>
  );
};

export default EmotionBadge;
