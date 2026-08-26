import React, { createContext, useContext, useState, useEffect } from 'react';
import { Track } from '../types';
import { useStats } from './StatsContext';
import { usePersistentBeats } from './TracksContext';

interface AudioContextType {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number;
  playTrack: (track: Track) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  clearAudio: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { incrementPlay } = useStats();
  const { beats: activeTracks } = usePersistentBeats();
  const [currentTrack, setCurrentTrack] = useState<Track | null>(() => {
    const saved = localStorage.getItem('pyrex_active_track');
    if (saved) {
      try {
        const track = JSON.parse(saved);
        // Migration: Discard stale/fabricated track data
        const forbiddenTitles = [
          'GO TIME', 'STARS', 'NIGHTMARE', 'ELEVATED', 'LIL BABY'
        ];
        // Check if track is fabricated based on common fake data
        const isFabricated = track && (
          forbiddenTitles.includes(track.title) || 
          track.bpm === 114 || 
          track.duration === '2:48'
        );
        
        if (isFabricated) {
          localStorage.removeItem('pyrex_active_track');
          return null;
        }
        return track;
      } catch (e) {
        localStorage.removeItem('pyrex_active_track');
        return null;
      }
    }
    return null;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (currentTrack) {
      localStorage.setItem('pyrex_active_track', JSON.stringify(currentTrack));
    } else {
      localStorage.removeItem('pyrex_active_track');
    }
  }, [currentTrack]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleNext();
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack]);

  const handleNext = () => {
    if (activeTracks.length === 0) return;
    const currentIndex = activeTracks.findIndex((t) => t.id === currentTrack?.id);
    const nextIndex = (currentIndex + 1) % activeTracks.length;
    setCurrentTrack(activeTracks[nextIndex]);
    setProgress(0);
    setIsPlaying(true);
    incrementPlay();
  };

  const handlePrev = () => {
    if (activeTracks.length === 0) return;
    const currentIndex = activeTracks.findIndex((t) => t.id === currentTrack?.id);
    const prevIndex = (currentIndex - 1 + activeTracks.length) % activeTracks.length;
    setCurrentTrack(activeTracks[prevIndex]);
    setProgress(0);
    setIsPlaying(true);
    incrementPlay();
  };

  const playTrack = (track: Track) => {
    if (currentTrack?.id === track.id) {
      if (!isPlaying) incrementPlay();
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
      setProgress(0);
      incrementPlay();
    }
  };

  const togglePlay = () => {
    if (!isPlaying && currentTrack) incrementPlay();
    setIsPlaying(!isPlaying);
  };

  const clearAudio = () => {
    setCurrentTrack(null);
    setIsPlaying(false);
    setProgress(0);
    localStorage.removeItem('pyrex_active_track');
  };

  return (
    <AudioContext.Provider
      value={{
        currentTrack,
        isPlaying,
        progress,
        playTrack,
        togglePlay,
        nextTrack: handleNext,
        prevTrack: handlePrev,
        clearAudio,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
