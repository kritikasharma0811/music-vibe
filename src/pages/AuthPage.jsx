import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard.jsx';
import Button from '../components/Button.jsx';
import NeonText from '../components/NeonText.jsx';
import ParticleBackground from '../components/ParticleBackground.jsx';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy authentication
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative p-4">
      <ParticleBackground />
      
      <Link to="/" className="absolute top-6 left-6 text-gray-400 hover:text-white">
        &larr; Back to Home
      </Link>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <GlassCard className="p-8 border-t-4 border-t-[var(--color-primary-cyan)]">
          <div className="text-center mb-8">
            <NeonText text="MusicAI" as="h2" className="text-3xl font-bold mb-2" />
            <p className="text-gray-400">{isLogin ? 'Welcome back, explorer' : 'Start your sonic journey'}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm text-gray-400 mb-1">Username</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[var(--color-primary-cyan)]"
                  required
                />
              </div>
            )}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Email</label>
              <input 
                type="email" 
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[var(--color-primary-cyan)]"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Password</label>
              <input 
                type="password" 
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[var(--color-primary-cyan)]"
                required
              />
            </div>

            <Button type="submit" className="w-full mt-6">
              {isLogin ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-400">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="text-[var(--color-primary-cyan)] hover:underline"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default AuthPage;
