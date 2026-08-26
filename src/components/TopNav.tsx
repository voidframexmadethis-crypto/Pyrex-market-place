import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Heart, ShoppingCart, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { useSettings } from '../context/SettingsContext';

export const TopNav: React.FC = () => {
  const { settings } = useSettings();
  
  return (
    <header className="fixed top-[44px] left-0 right-0 h-[70px] bg-transparent border-b border-[#1f2937] z-50 flex items-center px-6 md:px-12 justify-between">
      <Link to="/" className="flex items-center gap-2 group shrink-0">
        <div className="relative flex items-center justify-center w-9 h-9">
          <svg viewBox="0 0 32 32" className="w-full h-full text-red-600 group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]">
            <path fill="currentColor" d="M16 1.5L20.2 10l9.3 1.3-6.7 6.6 1.6 9.3-8.4-4.4-8.4 4.4 1.6-9.3-6.7-6.6 9.3-1.3L16 1.5z" />
            <path fill="#0b0f19" d="M14 12v9l7-4.5-7-4.5z" />
          </svg>
        </div>
        <span className="text-white font-black text-2xl tracking-tighter">
          PYREX<span className="font-medium text-zinc-300 tracking-tight">SPINNA</span>
        </span>
      </Link>
      
      <nav className="hidden lg:flex items-center gap-8 whitespace-nowrap">
        {[
          { label: 'Home', to: '/' },
          { label: 'Tracks', to: '/player' },
          { label: 'Videos', to: '/videos' },
          { label: 'Beat Packs', to: '/packs' },
          { label: 'Bundles', to: '/bundles' },
          { label: 'Services', to: '/services' },
          { label: 'Merch', to: '/merch' },
          { label: 'Admin', to: '/admin' }
        ].map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) => cn(
              "text-sm font-semibold transition-colors uppercase tracking-tight",
              isActive ? "text-white" : "text-[#9ca3af] hover:text-white"
            )}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-6">
        <button className="text-[#9ca3af] hover:text-white transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button className="text-[#9ca3af] hover:text-white transition-colors relative">
          <ShoppingCart className="w-5 h-5" />
          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#dc2626] text-white text-[8px] font-black rounded-full flex items-center justify-center">0</span>
        </button>
        <Link to="/admin" className="w-8 h-8 shrink-0 aspect-square rounded-full overflow-hidden border border-[#1f2937] hover:border-[#dc2626] transition-colors">
          <img src={settings.profilePicUrl} alt="User" className="w-full h-full object-cover" />
        </Link>
      </div>
    </header>
  );
};
