import React, { createContext, useContext, useState, useEffect } from 'react';

interface StatsState {
  followers: number;
  isFollowing: boolean;
  plays: number;
  sales: number;
  tracks: number;
}

interface StatsContextType {
  stats: StatsState;
  toggleFollow: () => void;
  incrementPlay: () => void;
}

const StatsContext = createContext<StatsContextType | undefined>(undefined);

export const StatsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stats, setStats] = useState<StatsState>(() => {
    const savedFollowers = localStorage.getItem('pyrex_follower_count');
    const savedStatus = localStorage.getItem('pyrex_is_following');
    const savedPlays = localStorage.getItem('pyrex_play_count');
    const savedSales = localStorage.getItem('pyrex_sale_count');

    return {
      followers: savedFollowers ? parseInt(savedFollowers, 10) : 0,
      isFollowing: savedStatus === 'true',
      plays: savedPlays ? parseInt(savedPlays, 10) : 0,
      sales: savedSales ? parseInt(savedSales, 10) : 0,
      tracks: 0 // This will be dynamic based on actual tracks later
    };
  });

  const toggleFollow = () => {
    setStats(prev => {
      const newIsFollowing = !prev.isFollowing;
      const newFollowerCount = newIsFollowing ? prev.followers + 1 : prev.followers - 1;
      
      localStorage.setItem('pyrex_follower_count', newFollowerCount.toString());
      localStorage.setItem('pyrex_is_following', newIsFollowing.toString());
      
      return {
        ...prev,
        followers: newFollowerCount,
        isFollowing: newIsFollowing
      };
    });
  };

  const incrementPlay = () => {
    setStats(prev => {
      const newPlays = prev.plays + 1;
      localStorage.setItem('pyrex_play_count', newPlays.toString());
      return { ...prev, plays: newPlays };
    });
  };

  return (
    <StatsContext.Provider value={{ stats, toggleFollow, incrementPlay }}>
      {children}
    </StatsContext.Provider>
  );
};

export const useStats = () => {
  const context = useContext(StatsContext);
  if (context === undefined) {
    throw new Error('useStats must be used within a StatsProvider');
  }
  return context;
};
