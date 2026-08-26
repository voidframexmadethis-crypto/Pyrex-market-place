import React, { createContext, useContext, useState, useEffect } from 'react';

import { BeatBundle } from '../types';

export interface YouTubeVideo {
  id: string;
  title: string;
  views: string;
  date: string;
}

interface SettingsState {
  paypalEmail: string;
  tagline: string;
  bio: string;
  bannerUrl: string;
  profilePicUrl: string;
  hardware: string;
  memberSince: string;
  videoUrl: string;
  flashSaleActive: boolean;
  flashSaleHeadline: string;
  flashSaleDescription: string;
  flashSaleSinglePrice: string;
  flashSaleBundlePrice: string;
  flashSaleBundleDesc: string;
  flashSaleEndsAt: string;
  youtubeVideos: YouTubeVideo[];
  customBundles: BeatBundle[];
}

interface SettingsContextType {
  settings: SettingsState;
  updateSettings: (newSettings: Partial<SettingsState>) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const DEFAULT_YOUTUBE_VIDEOS: YouTubeVideo[] = [
  { id: "sT6G-uJkP9o", title: "THE MAKING OF RODDY RICCH'S 'THE BOX' | Genius Deconstructed", views: "15M", date: "4 years ago" },
  { id: "-d_opU4SNfs", title: "THE MAKING OF JACK HARLOW'S 'WHAT'S POPPIN' | Genius Deconstructed", views: "8.2M", date: "4 years ago" },
  { id: "nb0jHcFuVs8", title: "THE MAKING OF JUICE WRLD'S 'ALL GIRLS ARE THE SAME' | Genius Deconstructed", views: "10.4M", date: "5 years ago" },
  { id: "1F2l6t1-d3A", title: "PYREX WHIPPA INTERVIEW: PLACEMENTS, SOUTHSIDE ADVICE & STUDIO SECRETS", views: "185K", date: "1 year ago" }
];

const DEFAULT_SETTINGS: SettingsState = {
  paypalEmail: 'your-paypal-email@domain.com',
  tagline: 'Professional production for serious artists',
  bio: 'A premium music marketplace for high-quality trap and drill beats.',
  bannerUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=2000',
  profilePicUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  hardware: 'FL Studio 21, MPC One, Apollo Twin',
  memberSince: 'Sept 2024',
  videoUrl: 'sT6G-uJkP9o',
  flashSaleActive: true,
  flashSaleHeadline: '🚨 VIP FLASH SALE DROP',
  flashSaleDescription: 'New trap beats & custom production bundles available now.',
  flashSaleSinglePrice: '$29.99',
  flashSaleBundlePrice: '$55.99',
  flashSaleBundleDesc: '4-Beat Pack Deal',
  flashSaleEndsAt: '2026-09-15T23:59',
  youtubeVideos: DEFAULT_YOUTUBE_VIDEOS,
  customBundles: [],
};

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SettingsState>(() => {
    const savedPaypal = localStorage.getItem('pyrex_paypal_email');
    const savedTagline = localStorage.getItem('pyrex_tagline');
    const savedBio = localStorage.getItem('pyrex_bio');
    const savedBanner = localStorage.getItem('pyrex_banner');
    const savedProfilePic = localStorage.getItem('pyrex_profile_pic');
    const savedHardware = localStorage.getItem('pyrex_hardware');
    const savedMemberSince = localStorage.getItem('pyrex_member_since');
    const savedVideoUrl = localStorage.getItem('pyrex_video_url');
    const savedFlashActive = localStorage.getItem('pyrex_flash_active');
    const savedFlashHeadline = localStorage.getItem('pyrex_flash_headline');
    const savedFlashDesc = localStorage.getItem('pyrex_flash_desc');
    const savedFlashSingle = localStorage.getItem('pyrex_flash_single');
    const savedFlashBundle = localStorage.getItem('pyrex_flash_bundle');
    const savedFlashBundleDesc = localStorage.getItem('pyrex_flash_bundle_desc');
    const savedFlashEnds = localStorage.getItem('pyrex_flash_ends');
    const savedVideos = localStorage.getItem('pyrex_youtube_videos');
    const savedBundles = localStorage.getItem('pyrex_custom_bundles');
    let youtubeVideos = DEFAULT_SETTINGS.youtubeVideos;
    if (savedVideos) {
      try {
        youtubeVideos = JSON.parse(savedVideos);
      } catch (e) {
        console.error('Failed to parse saved youtube videos', e);
      }
    }
    
    let customBundles = DEFAULT_SETTINGS.customBundles;
    if (savedBundles) {
      try {
        customBundles = JSON.parse(savedBundles);
      } catch (e) {
        console.error('Failed to parse saved bundles', e);
      }
    }

    return {
      paypalEmail: savedPaypal || DEFAULT_SETTINGS.paypalEmail,
      tagline: savedTagline || DEFAULT_SETTINGS.tagline,
      bio: savedBio || DEFAULT_SETTINGS.bio,
      bannerUrl: savedBanner || DEFAULT_SETTINGS.bannerUrl,
      profilePicUrl: savedProfilePic || DEFAULT_SETTINGS.profilePicUrl,
      hardware: savedHardware || DEFAULT_SETTINGS.hardware,
      memberSince: savedMemberSince || DEFAULT_SETTINGS.memberSince,
      videoUrl: savedVideoUrl || DEFAULT_SETTINGS.videoUrl,
      flashSaleActive: savedFlashActive !== null ? savedFlashActive === 'true' : DEFAULT_SETTINGS.flashSaleActive,
      flashSaleHeadline: savedFlashHeadline || DEFAULT_SETTINGS.flashSaleHeadline,
      flashSaleDescription: savedFlashDesc || DEFAULT_SETTINGS.flashSaleDescription,
      flashSaleSinglePrice: savedFlashSingle || DEFAULT_SETTINGS.flashSaleSinglePrice,
      flashSaleBundlePrice: savedFlashBundle || DEFAULT_SETTINGS.flashSaleBundlePrice,
      flashSaleBundleDesc: savedFlashBundleDesc || DEFAULT_SETTINGS.flashSaleBundleDesc,
      flashSaleEndsAt: savedFlashEnds || DEFAULT_SETTINGS.flashSaleEndsAt,
      youtubeVideos,
      customBundles,
    };
  });

  const updateSettings = (newSettings: Partial<SettingsState>) => {
    setSettings(prev => {
      const updated = { ...prev, ...newSettings };
      if (newSettings.paypalEmail !== undefined) localStorage.setItem('pyrex_paypal_email', updated.paypalEmail);
      if (newSettings.tagline !== undefined) localStorage.setItem('pyrex_tagline', updated.tagline);
      if (newSettings.bio !== undefined) localStorage.setItem('pyrex_bio', updated.bio);
      if (newSettings.bannerUrl !== undefined) localStorage.setItem('pyrex_banner', updated.bannerUrl);
      if (newSettings.profilePicUrl !== undefined) localStorage.setItem('pyrex_profile_pic', updated.profilePicUrl);
      if (newSettings.hardware !== undefined) localStorage.setItem('pyrex_hardware', updated.hardware);
      if (newSettings.memberSince !== undefined) localStorage.setItem('pyrex_member_since', updated.memberSince);
      if (newSettings.videoUrl !== undefined) localStorage.setItem('pyrex_video_url', updated.videoUrl);
      if (newSettings.flashSaleActive !== undefined) localStorage.setItem('pyrex_flash_active', String(updated.flashSaleActive));
      if (newSettings.flashSaleHeadline !== undefined) localStorage.setItem('pyrex_flash_headline', updated.flashSaleHeadline);
      if (newSettings.flashSaleDescription !== undefined) localStorage.setItem('pyrex_flash_desc', updated.flashSaleDescription);
      if (newSettings.flashSaleSinglePrice !== undefined) localStorage.setItem('pyrex_flash_single', updated.flashSaleSinglePrice);
      if (newSettings.flashSaleBundlePrice !== undefined) localStorage.setItem('pyrex_flash_bundle', updated.flashSaleBundlePrice);
      if (newSettings.flashSaleBundleDesc !== undefined) localStorage.setItem('pyrex_flash_bundle_desc', updated.flashSaleBundleDesc);
      if (newSettings.flashSaleEndsAt !== undefined) localStorage.setItem('pyrex_flash_ends', updated.flashSaleEndsAt);
      if (newSettings.youtubeVideos !== undefined) localStorage.setItem('pyrex_youtube_videos', JSON.stringify(updated.youtubeVideos));
      if (newSettings.customBundles !== undefined) localStorage.setItem('pyrex_custom_bundles', JSON.stringify(updated.customBundles));
      return updated;
    });
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
