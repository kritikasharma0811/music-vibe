import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import WebcamCapture from '../components/WebcamCapture.jsx';
import EmotionDisplay from '../components/EmotionDisplay.jsx';
import SongCard from '../components/SongCard.jsx';
import NeonText from '../components/NeonText.jsx';
import useEmotionDetection from '../hooks/useEmotionDetection.jsx';

const RecommendationPage = () => {
  const {
    videoRef,
    isModelsLoaded,
    currentEmotion,
    confidence,
    isDetecting,
    startDetection,
    stopDetection
  } = useEmotionDetection();

  const recommendedSongs = currentEmotion ? [
    { id: 1, title: `${currentEmotion} Vibes 1`, artist: 'AI Artist', coverUrl: 'https://placehold.co/100x100/1a1a2e/00f0ff?text=AI1' },
    { id: 2, title: `${currentEmotion} Tunes 2`, artist: 'AI Band', coverUrl: 'https://placehold.co/100x100/1a1a2e/f472b6?text=AI2' },
    { id: 3, title: `Perfect for ${currentEmotion}`, artist: 'AI Beats', coverUrl: 'https://placehold.co/100x100/1a1a2e/8b5cf6?text=AI3' },
  ] : [];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-dark-bg)]">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="mb-8">
            <NeonText text="Mood Match" as="h1" className="text-4xl font-bold mb-2" />
            <p className="text-gray-400">Let our AI analyze your expression and curate the perfect playlist.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="flex flex-col items-center">
              <WebcamCapture 
                ref={videoRef} 
                onStart={startDetection} 
                onStop={stopDetection} 
                isDetecting={isDetecting} 
              />
            </div>
            <div className="flex flex-col items-center justify-center">
              <EmotionDisplay 
                currentEmotion={currentEmotion} 
                confidence={confidence} 
                isModelsLoaded={isModelsLoaded} 
              />
            </div>
          </div>

          {currentEmotion && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <NeonText text={`Recommended for ${currentEmotion}`} as="h2" className="text-2xl font-bold mb-6 capitalize" color="cyan" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recommendedSongs.map(song => (
                  <SongCard key={song.id} {...song} onPlay={() => console.log('Play', song.title)} />
                ))}
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
};

export default RecommendationPage;
