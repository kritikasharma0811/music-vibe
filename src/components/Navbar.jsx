import React from 'react';
import { Link } from 'react-router-dom';
import { FaUserCircle, FaSearch } from 'react-icons/fa';
import NeonText from './NeonText.jsx';

const Navbar = () => {
  return (
    <nav className="glass-card flex items-center justify-between px-6 py-4 sticky top-0 z-50">
      <Link to="/" className="flex items-center space-x-2">
        <NeonText text="MusicAI" as="h2" className="text-2xl font-bold" />
      </Link>
      
      <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <FaSearch className="text-gray-400" />
        </div>
        <input 
          type="text" 
          placeholder="Search for songs, artists, or moods..." 
          className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--color-primary-cyan)] transition-colors"
        />
      </div>

      <div className="flex items-center space-x-4">
        <Link to="/auth" className="text-gray-300 hover:text-white transition-colors">Login</Link>
        <Link to="/dashboard">
          <FaUserCircle className="text-3xl text-[var(--color-primary-cyan)] hover:text-[var(--color-secondary-pink)] transition-colors" />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
