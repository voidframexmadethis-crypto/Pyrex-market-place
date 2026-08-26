import React from 'react';
import { Outlet } from 'react-router-dom';
import { TopNav } from './TopNav';
import { AudioPlayer } from './AudioPlayer';
import { VerificationBanner } from './VerificationBanner';
import { FlashSaleAnnouncement } from './FlashSaleAnnouncement';
import { useAudio } from '../context/AudioContext';
import { CheckoutModal } from './CheckoutModal';

export const Layout: React.FC = () => {
  const { currentTrack, isPlaying, progress, togglePlay, nextTrack, prevTrack } = useAudio();

  return (
    <div 
      className="min-h-screen text-white selection:bg-red-600 selection:text-white font-sans flex flex-col relative bg-transparent"
    >
      <div className="relative z-10 flex flex-col min-h-screen">
        <VerificationBanner />
        <TopNav />
        
        <main className="flex-1 pt-[114px]">
          <FlashSaleAnnouncement />
          <Outlet />
        </main>

        <AudioPlayer
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          onNext={nextTrack}
          onPrev={prevTrack}
          progress={progress}
        />
        <CheckoutModal />
      </div>
    </div>
  );
};
