import React from 'react';
import { CheckCircle2, MapPin, Share2, Settings as SettingsIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStats } from '../context/StatsContext';
import { useSettings } from '../context/SettingsContext';
import { usePersistentBeats } from '../context/TracksContext';

export const ProfileHero: React.FC = () => {
  const { stats, toggleFollow } = useStats();
  const { settings } = useSettings();
  const { beats: tracks } = usePersistentBeats();
  const navigate = useNavigate();

  const displayStats = [
    { label: 'Plays', value: stats.plays.toLocaleString() },
    { label: 'Sales', value: stats.sales.toLocaleString() },
    { label: 'Tracks', value: tracks.length.toString() },
    { label: 'Followers', value: stats.followers.toLocaleString() },
  ];

  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden mb-6">
      <div className="h-48 md:h-64 relative flex items-center justify-center overflow-hidden">
        <img 
          src={settings.bannerUrl}
          alt="Profile Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
        <div className="absolute inset-0 opacity-10 pointer-events-none select-none flex items-center justify-center whitespace-nowrap text-6xl font-black rotate-[-12deg]">
          PYREX SPINNA PYREX SPINNA PYREX SPINNA
        </div>
        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter drop-shadow-2xl z-10 uppercase">
          PYREX <span className="text-zinc-400">SPINNA</span>
        </h1>
      </div>

      <div className="px-6 pb-6 pt-0 flex flex-col md:flex-row gap-6 items-start md:items-end">
        <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 aspect-square -mt-12 md:-mt-16 rounded-full border-4 border-zinc-900 bg-zinc-800 overflow-hidden relative z-20">
          <img src={settings.profilePicUrl} alt="Avatar" className="w-full h-full object-cover" />
          <div className="absolute bottom-1 right-1 w-6 h-6 md:w-8 md:h-8 bg-red-600 rounded-full flex items-center justify-center text-white border-4 border-zinc-900">
            <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4" />
          </div>
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl md:text-3xl font-black text-white uppercase italic">Pyrex Spinna</h2>
            <CheckCircle2 className="w-5 h-5 text-red-600" />
          </div>
          <div className="flex items-center gap-4 text-xs md:text-sm text-zinc-500 font-medium">
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Worldwide</span>
            <span>•</span>
            <span>Producer</span>
          </div>
          <p className="text-xs md:text-sm text-zinc-400 max-w-xl">
            {settings.tagline}
          </p>

          <div className="flex gap-6 md:gap-8 pt-4 border-t border-zinc-800/50">
            {displayStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-black text-white">{stat.value}</p>
                <p className="text-[10px] uppercase font-bold text-zinc-600 tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <button 
            onClick={toggleFollow}
            className={`flex-1 md:flex-none px-6 py-2.5 font-bold rounded-lg transition-all text-sm uppercase tracking-widest ${
              stats.isFollowing 
                ? 'bg-zinc-800 text-zinc-400 border border-zinc-700' 
                : 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20'
            }`}
          >
            {stats.isFollowing ? 'FOLLOWING ✓' : '+ FOLLOW'}
          </button>
          <button 
            onClick={() => navigate('/admin')}
            className="flex-1 md:flex-none px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-lg transition-colors text-sm border border-zinc-700 flex items-center justify-center gap-2"
          >
            <SettingsIcon className="w-4 h-4" />
            DASHBOARD
          </button>
          <button className="flex-1 md:flex-none px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-lg transition-colors text-sm border border-zinc-700">
            Message
          </button>
          <button className="px-3 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors border border-zinc-700">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="px-6 pb-6 border-t border-zinc-800/50 pt-6">
        <p className="text-sm text-zinc-400 leading-relaxed max-w-3xl">
          {settings.bio}
        </p>
      </div>
    </section>
  );
};
