import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaHeart } from 'react-icons/fa';

const SongCard = ({ title, artist, coverUrl, onPlay }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-card rounded-xl p-4 flex items-center space-x-4 hover:bg-white/10 transition-colors group cursor-pointer"
      onClick={onPlay}
    >
      <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
        <img src={coverUrl || "https://placehold.co/100x100/1a1a2e/00f0ff?text=Music"} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <FaPlay className="text-[var(--color-primary-cyan)]" />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-white truncate">{title || "Unknown Title"}</h4>
        <p className="text-sm text-gray-400 truncate">{artist || "Unknown Artist"}</p>
      </div>
      <button className="text-gray-400 hover:text-[var(--color-secondary-pink)] transition-colors p-2">
        <FaHeart />
      </button>
    </motion.div>
  );
};

export default SongCard;
