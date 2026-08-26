import React, { useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Download, Share2, Zap } from 'lucide-react';
import WaveSurfer from 'wavesurfer.js';
import { Track } from '../types';
import { cn } from '../lib/utils';
import { useCart } from '../context/CartContext';

interface AudioPlayerProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  progress: number;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  progress,
}) => {
  const { openCheckout } = useCart();
  const waveformRef = useRef<HTMLDivElement>(null);
  const wavesurfer = useRef<WaveSurfer | null>(null);

  useEffect(() => {
    if (!waveformRef.current) return;
    
    wavesurfer.current = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: '#a1a1aa',
      progressColor: '#ffffff',
      barWidth: 2,
      barRadius: 2,
      height: 40,
      cursorWidth: 0,
    });

    if (currentTrack?.audioUrl) {
      wavesurfer.current.load(currentTrack.audioUrl);
    }

    return () => {
      wavesurfer.current?.destroy();
    };
  }, [currentTrack?.id, currentTrack?.audioUrl]);

  useEffect(() => {
    if (wavesurfer.current) {
      isPlaying ? wavesurfer.current.play() : wavesurfer.current.pause();
    }
  }, [isPlaying]);

  if (!currentTrack) {
    return null;
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Listen to ${currentTrack.title} by ${currentTrack.producer}`,
        text: `Check out this beat on Pyrex Spinna's marketplace!`,
        url: window.location.href,
      }).catch((err) => {
        if (err.name !== 'AbortError') {
          console.error('Error sharing:', err);
        }
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-[95px] bg-white border-t border-zinc-200 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] z-[100] flex items-center justify-between px-6 md:px-12">
      {/* Left: Track Info */}
      <div className="flex items-center gap-4 min-w-[300px]">
        <div className="w-[60px] h-[60px] bg-zinc-100 rounded-lg overflow-hidden flex-shrink-0 shadow-md border border-zinc-200">
          {currentTrack.artwork && (
            <img 
              src={currentTrack.artwork} 
              alt={currentTrack.title} 
              className="w-full h-full object-cover" 
            />
          )}
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <p className="text-[1rem] font-black text-black tracking-tighter uppercase italic">{currentTrack.title}</p>
            {currentTrack.isHighQuality && (
              <span className="flex items-center gap-0.5 bg-black text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest">
                <Zap className="w-2 h-2 fill-[#dc2626] text-[#dc2626]" />
                Lossless
              </span>
            )}
          </div>
          <p className="text-[0.75rem] text-zinc-500 font-bold uppercase tracking-widest">{currentTrack.producer}</p>
        </div>
      </div>

      {/* Center: Controls */}
      <div className="flex flex-col items-center gap-2 flex-1 max-w-[500px]">
        <div className="flex items-center gap-8 text-black">
          <button onClick={onPrev} className="hover:text-[#dc2626] transition-colors p-1">
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button 
            onClick={onTogglePlay}
            className="w-12 h-12 bg-[#dc2626] text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-red-900/25 active:scale-95"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>
          <button onClick={onNext} className="hover:text-[#dc2626] transition-colors p-1">
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
        
        {/* Waveform */}
        <div className="w-full h-[40px] px-2" ref={waveformRef} />
      </div>

      {/* Right: Actions */}
      <div className="min-w-[320px] flex justify-end items-center gap-3">
        <button 
          onClick={handleShare}
          className="p-2.5 text-zinc-400 hover:text-[#dc2626] hover:bg-red-50 rounded-lg transition-all"
          title="Share Beat"
        >
          <Share2 className="w-5 h-5" />
        </button>
        <button className="flex items-center gap-2 bg-white border-2 border-zinc-200 text-zinc-600 font-black px-4 py-2.5 rounded-lg text-[0.7rem] uppercase tracking-widest hover:border-[#dc2626] hover:text-[#dc2626] transition-all">
          <Download className="w-4 h-4" />
          Free
        </button>
        <button 
          onClick={() => openCheckout({
            id: currentTrack.id,
            name: currentTrack.title,
            price: currentTrack.price,
            description: 'Untagged High-Quality Audio Bundle'
          })}
          className="bg-[#dc2626] text-white font-black px-6 py-3 rounded-lg text-[0.75rem] uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg shadow-red-900/15 transform hover:-translate-y-0.5 active:translate-y-0"
        >
          Buy ${currentTrack.price.toFixed(2)}
        </button>
      </div>
    </footer>
  );
};
