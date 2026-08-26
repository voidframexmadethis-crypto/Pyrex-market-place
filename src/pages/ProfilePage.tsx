import React from 'react';
import { ProfileHero } from '../components/ProfileHero';
import { RightSidebar } from '../components/RightSidebar';

const ProfilePage: React.FC = () => {
  return (
    <div className="space-y-6 mx-auto max-w-[999px] px-4 md:px-6 py-8">
      <ProfileHero />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
            <h2 className="text-xl font-black text-white mb-4 uppercase">Biography</h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Enter your professional biography here. Describe your journey, your sound, and your achievements as a producer.
            </p>
          </div>
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
            <h2 className="text-xl font-black text-white mb-4 uppercase">Equipment & Sound</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'DAW', value: 'Add your DAW' },
                { label: 'Hardware', value: 'Add your hardware' },
                { label: 'Synths', value: 'Add your favorite plugins' },
                { label: 'Monitors', value: 'Add your monitors' }
              ].map(item => (
                <div key={item.label}>
                  <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{item.label}</p>
                  <p className="text-sm font-black text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="hidden lg:block">
          <RightSidebar />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
