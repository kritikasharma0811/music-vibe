import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, className = '', variant = 'primary', type = 'button' }) => {
  const baseClasses = "px-6 py-3 rounded-full font-semibold transition-all duration-300";
  const variants = {
    primary: "bg-gradient-to-r from-[var(--color-primary-cyan)] to-[var(--color-primary-purple)] text-white hover:neon-glow",
    secondary: "bg-white/10 text-white hover:bg-white/20 border border-white/20",
    outline: "border-2 border-[var(--color-primary-cyan)] text-[var(--color-primary-cyan)] hover:bg-[var(--color-primary-cyan)] hover:text-black"
  };

  return (
    <motion.button 
      type={type}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;
