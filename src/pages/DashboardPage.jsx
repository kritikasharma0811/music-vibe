import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import SongCard from '../components/SongCard.jsx';
import PlaylistCard from '../components/PlaylistCard.jsx';
import NeonText from '../components/NeonText.jsx';

const DashboardPage = () => {
  const recentSongs = [
    { id: 1, title: 'Neon Nights', artist: 'Synthwave Boy', coverUrl: 'https://placehold.co/100x100/1a1a2e/f472b6?text=NN' },
    { id: 2, title: 'Digital Love', artist: 'Daft Punk', coverUrl: 'https://placehold.co/100x100/1a1a2e/00f0ff?text=DL' },
    { id: 3, title: 'Cybernetic', artist: 'Kavinsky', coverUrl: 'https://placehold.co/100x100/1a1a2e/8b5cf6?text=CY' },
  ];

  const featuredPlaylists = [
    { id: 1, title: 'Deep Focus', description: 'Instrumental beats for deep work.', trackCount: 42, coverUrl: 'https://placehold.co/300x300/2a1a4e/8b5cf6?text=Focus' },
    { id: 2, title: 'Chill Vibes', description: 'Relaxing tunes to unwind.', trackCount: 30, coverUrl: 'https://placehold.co/300x300/1a2a4e/00f0ff?text=Chill' },
    { id: 3, title: 'Hype Up', description: 'High energy for workouts.', trackCount: 25, coverUrl: 'https://placehold.co/300x300/4a1a2e/f472b6?text=Hype' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-dark-bg)]">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="mb-10">
            <h1 className="text-4xl font-bold font-[var(--font-outfit)] mb-2">
              Good Evening, <span className="text-[var(--color-primary-cyan)]">User</span>
            </h1>
            <p className="text-gray-400">Ready for some new tunes?</p>
          </div>

          <section className="mb-12">
            <NeonText text="Recently Played" as="h2" className="text-2xl font-bold mb-6" color="purple" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentSongs.map(song => (
                <SongCard key={song.id} {...song} onPlay={() => console.log('Play', song.title)} />
              ))}
            </div>
          </section>

          <section>
            <NeonText text="Made For You" as="h2" className="text-2xl font-bold mb-6" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredPlaylists.map(playlist => (
                <PlaylistCard key={playlist.id} {...playlist} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
