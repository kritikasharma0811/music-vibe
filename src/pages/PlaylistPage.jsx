import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import PlaylistCard from '../components/PlaylistCard.jsx';
import NeonText from '../components/NeonText.jsx';

const PlaylistPage = () => {
  const allPlaylists = [
    { id: 1, title: 'Deep Focus', description: 'Instrumental beats for deep work.', trackCount: 42, coverUrl: 'https://placehold.co/300x300/2a1a4e/8b5cf6?text=Focus' },
    { id: 2, title: 'Chill Vibes', description: 'Relaxing tunes to unwind.', trackCount: 30, coverUrl: 'https://placehold.co/300x300/1a2a4e/00f0ff?text=Chill' },
    { id: 3, title: 'Hype Up', description: 'High energy for workouts.', trackCount: 25, coverUrl: 'https://placehold.co/300x300/4a1a2e/f472b6?text=Hype' },
    { id: 4, title: 'Late Night Drive', description: 'Synthwave and retrowave tracks.', trackCount: 18, coverUrl: 'https://placehold.co/300x300/3a1a4e/8b5cf6?text=Drive' },
    { id: 5, title: 'Acoustic Morning', description: 'Start your day right.', trackCount: 22, coverUrl: 'https://placehold.co/300x300/5a3a2e/f472b6?text=Morning' },
    { id: 6, title: 'Cyberpunk City', description: 'Futuristic electronic sounds.', trackCount: 50, coverUrl: 'https://placehold.co/300x300/1a4a4e/00f0ff?text=Cyber' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-dark-bg)]">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="mb-8">
            <NeonText text="Your Library" as="h1" className="text-4xl font-bold mb-2" />
            <p className="text-gray-400">All your favorite playlists in one place.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allPlaylists.map(playlist => (
              <PlaylistCard key={playlist.id} {...playlist} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default PlaylistPage;
