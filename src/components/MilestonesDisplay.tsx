import React from 'react';
import { STORE_MILESTONES } from '../backend/milestonesData';

export const MilestonesDisplay: React.FC = () => {
  return (
    <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-8 shadow-2xl space-y-6">
      <h3 className="text-xl font-bold text-white uppercase italic tracking-tight">
        Music Award Plaques & Play Milestones
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STORE_MILESTONES.map((milestone, index) => (
          <div 
            key={index} 
            className={`p-4 rounded-lg border flex flex-col gap-1 ${
              milestone.status === 'Completed' ? 'bg-[#064e3b] border-[#065f46]' :
              milestone.status === 'In Progress' ? 'bg-[#1e3a8a] border-[#1e40af]' :
              'bg-transparent border-[#374151]'
            }`}
          >
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">
              {milestone.tier}
            </span>
            <span className="text-sm font-bold text-white">
              {milestone.target.toLocaleString()} Plays
            </span>
            <span className="text-[11px] text-zinc-300">
              {milestone.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
