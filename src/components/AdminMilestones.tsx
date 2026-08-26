import React from 'react';
import { STORE_MILESTONES } from '../backend/milestonesData';

export const AdminMilestones: React.FC = () => {
  return (
    <div id="admin-milestones-panel" className="bg-[#111827] border border-[#1f2937] rounded-xl p-8 shadow-2xl space-y-6">
      <div className="space-y-2">
        <h2 id="admin-milestones-title" className="text-xl font-black text-white uppercase italic tracking-tight flex items-center gap-2">
          <span>🔒</span> Admin Only: Play Milestone Plaques
        </h2>
        <p id="admin-milestones-description" className="text-xs text-zinc-400 font-medium">
          Track your progress toward the Music Award Group plaque tiers.
        </p>
      </div>

      <div id="admin-milestones-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {STORE_MILESTONES.map((milestone, index) => (
          <div 
            key={index} 
            id={`admin-milestone-card-${index}`}
            className={`p-5 rounded-lg border flex flex-col gap-2 transition-all duration-200 ${
              milestone.status === 'Completed' ? 'bg-[#064e3b] border-[#065f46] shadow-[0_4px_12px_rgba(6,78,59,0.15)]' :
              milestone.status === 'In Progress' ? 'bg-[#1e3a8a] border-[#1e40af] shadow-[0_4px_12px_rgba(30,58,138,0.15)]' :
              'bg-transparent border-[#1f2937] opacity-80'
            }`}
          >
            <div className="flex justify-between items-start">
              <span id={`admin-milestone-tier-${index}`} className="text-[10px] font-black text-[#dc2626] uppercase tracking-wider">
                {milestone.tier}
              </span>
              <span 
                id={`admin-milestone-badge-${index}`} 
                className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full tracking-widest ${
                  milestone.status === 'Completed' ? 'bg-[#059669] text-white' :
                  milestone.status === 'In Progress' ? 'bg-[#2563eb] text-white animate-pulse' :
                  'bg-[#374151] text-zinc-400'
                }`}
              >
                {milestone.status}
              </span>
            </div>
            <span id={`admin-milestone-target-${index}`} className="text-base font-black text-white tracking-tight">
              {milestone.target.toLocaleString()} Plays
            </span>
            <span id={`admin-milestone-label-${index}`} className="text-xs text-zinc-300 font-bold">
              {milestone.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
