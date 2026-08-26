import React, { useEffect, useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import { X } from 'lucide-react';

export const FlashSaleAnnouncement: React.FC = () => {
  const { settings } = useSettings();
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [isDismissed, setIsDismissed] = useState<boolean>(false);

  // Check if this specific flash sale has been dismissed in the current session
  useEffect(() => {
    const dismissKey = `pyrex_flash_dismissed_${settings.flashSaleEndsAt}_${settings.flashSaleHeadline}`;
    const dismissed = sessionStorage.getItem(dismissKey) === 'true';
    setIsDismissed(dismissed);
  }, [settings.flashSaleEndsAt, settings.flashSaleHeadline]);

  useEffect(() => {
    if (!settings.flashSaleEndsAt) return;

    const updateTimer = () => {
      const target = new Date(settings.flashSaleEndsAt).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft('EXPIRED');
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      let formattedTime = '';
      if (days > 0) formattedTime += `${days}d `;
      formattedTime += `${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;
      setTimeLeft(formattedTime);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [settings.flashSaleEndsAt]);

  const handleDismiss = () => {
    const dismissKey = `pyrex_flash_dismissed_${settings.flashSaleEndsAt}_${settings.flashSaleHeadline}`;
    sessionStorage.setItem(dismissKey, 'true');
    setIsDismissed(true);
  };

  if (!settings.flashSaleActive || timeLeft === 'EXPIRED' || isDismissed) return null;

  return (
    <div 
      id="flash-sale-banner" 
      className="bg-[#ff3b3b] text-white px-8 py-2.5 text-center font-black text-[10px] md:text-xs uppercase tracking-wider select-none relative z-50 border-b border-red-700/50 shadow-md pr-12"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3">
        <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2">
          <span id="flash-sale-headline" className="font-extrabold flex items-center gap-1.5 bg-white/20 px-2 py-0.5 rounded text-[9px] md:text-[10px]">
            {settings.flashSaleHeadline || "🚨 VIP FLASH SALE"}
          </span>
          <span id="flash-sale-description" className="text-white/95 font-medium normal-case">
            {settings.flashSaleDescription}
          </span>
        </div>
        
        <span className="hidden md:inline text-white/50">•</span>
        
        <div className="flex items-center gap-2">
          <div id="flash-sale-pricing" className="bg-black/20 px-2.5 py-0.5 rounded-full text-[9px] md:text-[10px] font-black tracking-widest text-white">
            Single: <span className="text-yellow-300">{settings.flashSaleSinglePrice}</span> | {settings.flashSaleBundleDesc}: <span className="text-yellow-300">{settings.flashSaleBundlePrice}</span>
          </div>
          
          {timeLeft && (
            <div id="flash-sale-timer" className="bg-black/40 text-yellow-300 px-2 py-0.5 rounded text-[9px] md:text-[10px] font-black tracking-wider flex items-center gap-1">
              <span>⏱️</span>
              <span>ENDS IN: {timeLeft}</span>
            </div>
          )}
        </div>
      </div>

      <button
        id="flash-sale-close"
        onClick={handleDismiss}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-md hover:bg-black/10 text-white hover:text-yellow-300 transition-colors focus:outline-none"
        aria-label="Close Announcement"
      >
        <X className="w-4.5 h-4.5" />
      </button>
    </div>
  );
};
