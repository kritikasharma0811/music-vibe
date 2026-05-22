import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import NeonText from '../components/NeonText.jsx';
import Button from '../components/Button.jsx';
import ParticleBackground from '../components/ParticleBackground.jsx';
import { FaHeadphones, FaCamera, FaMagic } from 'react-icons/fa';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <ParticleBackground />
      
      {/* Header */}
      <header className="p-6 flex justify-between items-center z-10">
        <NeonText text="MusicAI" as="h1" className="text-3xl font-bold" />
        <Link to="/auth">
          <Button variant="secondary">Login / Sign Up</Button>
        </Link>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h2 className="text-5xl md:text-7xl font-bold font-[var(--font-outfit)] mb-6 leading-tight">
            Music That Listens to <span className="text-gradient drop-shadow-[0_0_15px_rgba(244,114,182,0.8)]">Your Emotions</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Experience the next generation of music streaming. Our AI analyzes your facial expressions in real-time to curate the perfect playlist for your current mood.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/dashboard">
              <Button className="text-lg px-8 py-4">Get Started for Free</Button>
            </Link>
            <Link to="/recommendations">
              <Button variant="outline" className="text-lg px-8 py-4">Try Mood Match</Button>
            </Link>
          </div>
        </motion.div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto">
          {[
            { icon: <FaCamera />, title: "Facial Analysis", desc: "Real-time emotion detection using advanced computer vision." },
            { icon: <FaMagic />, title: "AI Curation", desc: "Smart algorithms that understand the emotional profile of every track." },
            { icon: <FaHeadphones />, title: "Seamless Playback", desc: "High-quality audio streaming with crossfade and gapless playback." }
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="glass-card p-8 rounded-2xl text-center"
            >
              <div className="text-4xl text-[var(--color-primary-cyan)] mb-4 flex justify-center neon-glow-cyan">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
      
      <footer className="p-6 text-center text-gray-500 z-10 border-t border-white/5 mt-12">
        <p>&copy; {new Date().getFullYear()} MusicAI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
