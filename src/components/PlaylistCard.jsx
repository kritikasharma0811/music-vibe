import React from 'react';
import { motion } from 'framer-motion';

const PlaylistCard = ({ title, description, coverUrl, trackCount }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.03 }}
      className="glass-card rounded-2xl overflow-hidden cursor-pointer group"
    >
      <div className="relative aspect-square">
        <img 
          src={coverUrl || "https://placehold.co/300x300/1a1a2e/8b5cf6?text=Playlist"} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-bg)] to-transparent opacity-80" />
      </div>
      <div className="p-5 relative mt-[-3rem] z-10">
        <h3 className="font-bold text-xl text-white mb-1 truncate">{title}</h3>
        <p className="text-sm text-gray-400 line-clamp-2">{description}</p>
        {trackCount && (
          <div className="mt-3 text-xs font-semibold text-[var(--color-primary-cyan)] bg-[var(--color-primary-cyan)]/10 inline-block px-2 py-1 rounded">
            {trackCount} tracks
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PlaylistCard;
