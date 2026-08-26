import React from 'react';
import { Service } from '../types';

interface ServicesGridProps {
  services: Service[];
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ services }) => {
  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mt-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-black text-white uppercase tracking-tighter">Work With Me</h3>
        <button className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest hover:text-white transition-colors">
          Professional services
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {services.length === 0 ? (
          <div className="col-span-full py-12 text-center text-zinc-600 font-bold uppercase tracking-widest text-[10px]">
            No services offered yet.
          </div>
        ) : services.map((service) => (
          <div key={service.id} className="bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-800 rounded-xl p-6 text-center hover:border-red-600 hover:-translate-y-1 transition-all group">
            <div className="text-3xl text-red-600 mb-4 flex justify-center">{service.icon}</div>
            <h4 className="text-[12px] font-black text-white mb-2">{service.name}</h4>
            <p className="text-[10px] text-zinc-500 mb-4 min-h-[32px]">{service.description}</p>
            <button className="px-4 py-2 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-black rounded hover:bg-red-600 hover:text-white transition-all uppercase tracking-widest">
              {service.buttonText}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
