import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import MoodChart from '../components/MoodChart.jsx';
import GlassCard from '../components/GlassCard.jsx';
import NeonText from '../components/NeonText.jsx';
import { FaPlay, FaHeart, FaClock } from 'react-icons/fa';

const AnalyticsPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-dark-bg)]">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="mb-8">
            <NeonText text="Your Listening Stats" as="h1" className="text-4xl font-bold mb-2" color="pink" />
            <p className="text-gray-400">Discover insights about your music habits and emotional journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <GlassCard className="flex items-center space-x-4">
              <div className="p-4 bg-[var(--color-primary-cyan)]/20 rounded-full text-[var(--color-primary-cyan)]">
                <FaPlay className="text-2xl" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Total Plays</p>
                <p className="text-2xl font-bold text-white">1,248</p>
              </div>
            </GlassCard>
            
            <GlassCard className="flex items-center space-x-4">
              <div className="p-4 bg-[var(--color-secondary-pink)]/20 rounded-full text-[var(--color-secondary-pink)]">
                <FaHeart className="text-2xl" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Favorites Added</p>
                <p className="text-2xl font-bold text-white">342</p>
              </div>
            </GlassCard>
            
            <GlassCard className="flex items-center space-x-4">
              <div className="p-4 bg-[var(--color-primary-purple)]/20 rounded-full text-[var(--color-primary-purple)]">
                <FaClock className="text-2xl" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Listening Time</p>
                <p className="text-2xl font-bold text-white">56h 12m</p>
              </div>
            </GlassCard>
          </div>

          <GlassCard className="mb-8">
            <h3 className="text-xl font-bold text-white mb-6">Weekly Mood Trend</h3>
            <MoodChart />
          </GlassCard>
        </main>
      </div>
    </div>
  );
};

export default AnalyticsPage;
