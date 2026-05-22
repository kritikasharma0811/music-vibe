import React from 'react';

const NeonText = ({ text, as: Component = 'h1', className = '', color = 'cyan' }) => {
  const glowClass = color === 'cyan' ? 'drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]' : 
                    color === 'pink' ? 'drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]' : 
                    'drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]';

  return (
    <Component className={`text-gradient ${glowClass} ${className}`}>
      {text}
    </Component>
  );
};

export default NeonText;
