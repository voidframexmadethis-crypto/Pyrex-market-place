import React from 'react';
import { Mic2, Building2, Headphones, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-transparent">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[0.75rem] text-[#dc2626] font-black uppercase tracking-[0.25em] mb-3">INDUSTRY PARTNERSHIPS & SERVICES</div>
          <h1 className="text-[2.5rem] md:text-[3rem] font-black tracking-tight mb-4 uppercase italic">Professional Music Network</h1>
          <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto font-medium">
            Connect directly with verified A&Rs, mix/master engineers, label executives, and playlist curators.
          </p>
        </div>

        {/* Industry Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* Role Card: Mix & Master Engineers */}
          <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-10 flex flex-col justify-between group hover:border-[#374151] transition-all shadow-2xl">
            <div>
              <div className="w-12 h-12 bg-transparent rounded-lg flex items-center justify-center mb-6 text-[#dc2626]">
                <Mic2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase italic tracking-tight">Audio Engineering</h3>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-8 font-medium">
                Professional mix and master services for artists seeking industry-standard vocal clarity and heavy low-end balance.
              </p>
            </div>
            <button className="bg-[#1f2937] hover:bg-[#374151] text-white py-3 font-bold rounded-lg transition-colors text-xs uppercase tracking-widest flex items-center justify-center gap-2">
              APPLY AS ENGINEER
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Role Card: A&Rs & Label Executives */}
          <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-10 flex flex-col justify-between group hover:border-[#374151] transition-all shadow-2xl">
            <div>
              <div className="w-12 h-12 bg-transparent rounded-lg flex items-center justify-center mb-6 text-[#dc2626]">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase italic tracking-tight">Label Executives & A&Rs</h3>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-8 font-medium">
                Exclusive talent acquisition portal for record label representatives looking to scout raw trap beats and unreleased stems.
              </p>
            </div>
            <button className="bg-[#1f2937] hover:bg-[#374151] text-white py-3 font-bold rounded-lg transition-colors text-xs uppercase tracking-widest flex items-center justify-center gap-2">
              REGISTER AS A&R
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Role Card: Playlist Curators & Managers */}
          <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-10 flex flex-col justify-between group hover:border-[#374151] transition-all shadow-2xl">
            <div>
              <div className="w-12 h-12 bg-transparent rounded-lg flex items-center justify-center mb-6 text-[#dc2626]">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase italic tracking-tight">Curators & Managers</h3>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-8 font-medium">
                Direct submission channels for high-reach playlist curators, artist managers, and promotional directors.
              </p>
            </div>
            <button className="bg-[#1f2937] hover:bg-[#374151] text-white py-3 font-bold rounded-lg transition-colors text-xs uppercase tracking-widest flex items-center justify-center gap-2">
              JOIN AS CURATOR
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Contact Information Box */}
        <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-10 md:p-12 flex flex-col lg:flex-row justify-between items-center gap-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-[#dc2626]" />
          <div className="relative z-10 text-center lg:text-left">
            <h3 className="text-2xl font-black text-white mb-3 uppercase italic tracking-tighter">Direct Industry Contact</h3>
            <p className="text-[#9ca3af] text-base font-medium">
              For custom licensing inquiries, exclusive splits, and direct label sync agreements.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto relative z-10">
            <input 
              type="email" 
              placeholder="Enter professional email..." 
              className="bg-transparent border border-[#374151] px-6 py-4 rounded-lg text-white outline-none focus:border-[#dc2626] transition-colors w-full sm:w-[300px] text-sm"
            />
            <button className="bg-[#dc2626] hover:bg-red-700 text-white px-10 py-4 font-black rounded-lg transition-colors uppercase tracking-widest text-xs whitespace-nowrap">
              INQUIRE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
