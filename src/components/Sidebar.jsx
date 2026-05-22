import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaMusic, FaList, FaChartBar, FaSmile } from 'react-icons/fa';

const Sidebar = () => {
  const links = [
    { to: "/dashboard", icon: <FaHome />, label: "Home" },
    { to: "/recommendations", icon: <FaSmile />, label: "Mood Match" },
    { to: "/playlists", icon: <FaList />, label: "Playlists" },
    { to: "/analytics", icon: <FaChartBar />, label: "Analytics" },
  ];

  return (
    <aside className="w-64 hidden md:flex flex-col glass-card h-[calc(100vh-80px)] sticky top-[80px] m-4 rounded-xl">
      <div className="p-6 flex-1">
        <ul className="space-y-4">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink 
                to={link.to} 
                className={({ isActive }) => 
                  `flex items-center space-x-4 p-3 rounded-xl transition-all duration-300 ${isActive ? 'bg-[var(--color-primary-cyan)]/20 text-[var(--color-primary-cyan)] neon-glow border border-[var(--color-primary-cyan)]/50' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`
                }
              >
                <span className="text-xl">{link.icon}</span>
                <span className="font-semibold">{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-6">
        <div className="bg-gradient-to-r from-[var(--color-primary-cyan)]/20 to-[var(--color-primary-purple)]/20 p-4 rounded-xl border border-white/10">
          <h4 className="text-white font-semibold mb-2">Pro Plan</h4>
          <p className="text-xs text-gray-400 mb-3">Unlock premium emotions and high-res audio.</p>
          <button className="w-full py-2 bg-gradient-to-r from-[var(--color-primary-cyan)] to-[var(--color-primary-purple)] rounded-lg text-white font-bold text-sm hover:neon-glow transition-all">
            Upgrade
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
