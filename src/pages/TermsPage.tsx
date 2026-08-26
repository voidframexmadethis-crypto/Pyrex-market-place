import React from 'react';
import { ShieldCheck, Scale, FileText, Lock, Globe } from 'lucide-react';

const TermsPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-[999px] px-4 md:px-6 space-y-12 py-12">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-black text-white tracking-tighter uppercase italic">Legal & Licensing</h1>
        <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Updated August 25, 2026 • Pyrex Spinna Production</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: <ShieldCheck />, label: 'Secure Payments', desc: 'Industry standard encryption' },
          { icon: <Scale />, label: 'Fair Licensing', desc: 'Transparent usage rights' },
          { icon: <Lock />, label: 'Data Privacy', desc: 'Your info is never sold' },
        ].map((item, i) => (
          <div key={i} className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl text-center">
            <div className="text-red-600 mb-4 flex justify-center">{item.icon}</div>
            <h3 className="text-sm font-black text-white uppercase mb-1">{item.label}</h3>
            <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
        <div className="p-8 md:p-12 space-y-12">
          <section className="space-y-4">
            <h2 className="text-2xl font-black text-white uppercase italic flex items-center gap-4">
              <FileText className="text-red-600" />
              1. Beat Licensing Terms
            </h2>
            <div className="space-y-4 text-zinc-400 text-sm leading-loose">
              <p>All beats purchased through this storefront are subject to the selected license agreement (MP3, WAV, Unlimited, or Exclusive). By purchasing, you agree to the usage limits defined in each license.</p>
              <p>Exclusive rights involve a transfer of ownership, whereas leases allow for non-exclusive commercial use up to a certain streaming or sales cap.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-black text-white uppercase italic flex items-center gap-4">
              <Globe className="text-red-600" />
              2. Distribution & Credit
            </h2>
            <div className="space-y-4 text-zinc-400 text-sm leading-loose">
              <p>Proper credit must be given in the format "Produced by Pyrex Spinna" in all digital distribution platforms (Spotify, Apple Music, YouTube, etc.).</p>
              <p>Failure to provide credit may result in a licensing violation and potential copyright claims.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-black text-white uppercase italic flex items-center gap-4">
              <Lock className="text-red-600" />
              3. Refund & Delivery
            </h2>
            <div className="space-y-4 text-zinc-400 text-sm leading-loose">
              <p>Due to the digital nature of audio files, all sales are final once the download links have been delivered to the customer's email.</p>
              <p>If you experience any technical issues with your files, please contact support immediately for a replacement link.</p>
            </div>
          </section>
        </div>
      </div>

      <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h3 className="text-white font-black uppercase italic text-lg">Still have questions?</h3>
          <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest">Our legal team is here to help clarify any terms.</p>
        </div>
        <button className="px-8 py-3 bg-white text-black font-black rounded-xl hover:bg-red-600 hover:text-white transition-all uppercase tracking-widest text-xs">
          Contact Legal
        </button>
      </div>
    </div>
  );
};

export default TermsPage;
