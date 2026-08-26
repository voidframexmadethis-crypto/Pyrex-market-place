import React from 'react';

export const VerificationBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-[#0b0f19] to-[#111827] border-b-2 border-[#dc2626] h-[44px] px-8 text-white flex flex-col md:flex-row justify-between items-center font-sans fixed top-0 left-0 right-0 z-[60]">
      <div className="flex items-center gap-3 mb-2 md:mb-0">
        <span className="bg-[#dc2626] text-white px-3 py-1 rounded font-black text-[0.65rem] tracking-[0.1em] uppercase shadow-lg shadow-red-900/20">
          AUTHENTICITY VERIFIED
        </span>
        <span className="text-[0.85rem] font-extrabold tracking-tight">
          100% Human Beats & Custom Production Only
        </span>
      </div>
      <div className="text-[#9ca3af] text-[0.7rem] font-black tracking-[0.05em] uppercase hidden sm:block">
        NO AI CONTENT • REAL STEMS • REAL MASTER FILES
      </div>
    </div>
  );
};
