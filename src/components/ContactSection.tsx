import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '../lib/utils';

export const ContactSection: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mt-6 mb-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-black text-white uppercase tracking-tighter mb-6">Contact Me</h3>
          <form className="space-y-3">
            <input
              type="text"
              placeholder="Name"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-600 transition-all"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-600 transition-all"
            />
            <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-600 cursor-pointer">
              <option>General Inquiry</option>
              <option>Beat Licensing</option>
              <option>Custom Beat</option>
              <option>Mix & Master</option>
            </select>
            <textarea
              placeholder="Message..."
              rows={4}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-600 transition-all resize-none"
            ></textarea>
            <button className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-black rounded-lg transition-all text-xs uppercase tracking-widest">
              Send Message
            </button>
          </form>
        </div>

        <div>
          <h3 className="font-black text-white uppercase tracking-tighter mb-6">Rate This Artist</h3>
          <p className="text-[11px] text-zinc-500 font-medium mb-4">How would you rate Pyrex Spinna's production quality?</p>
          <div className="flex gap-2 mb-8">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="transition-transform active:scale-90"
              >
                <Star
                  className={cn(
                    "w-8 h-8 transition-colors",
                    (hoverRating || rating) >= star ? "text-red-600 fill-red-600" : "text-zinc-800 fill-zinc-800"
                  )}
                />
              </button>
            ))}
          </div>
          <button className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-black rounded-lg transition-all text-xs uppercase tracking-widest border border-zinc-700">
            Submit Rating
          </button>
        </div>

        <div>
          <h3 className="font-black text-white uppercase tracking-tighter mb-6">Terms of Service</h3>
          <div className="h-[280px] overflow-y-auto space-y-4 pr-2 text-[10px] text-zinc-500 leading-relaxed scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
            <div>
              <p className="font-black text-zinc-300 uppercase mb-1">1. Beat Licensing</p>
              <p>All beats purchased through this storefront are subject to the selected license agreement.</p>
            </div>
            <div>
              <p className="font-black text-zinc-300 uppercase mb-1">2. Payments</p>
              <p>Payments must be completed before delivery of licensed files.</p>
            </div>
            <div>
              <p className="font-black text-zinc-300 uppercase mb-1">3. Copyright</p>
              <p>Producer retains ownership of the underlying composition unless an exclusive agreement states otherwise.</p>
            </div>
            <div>
              <p className="font-black text-zinc-300 uppercase mb-1">4. Refund Policy</p>
              <p>Digital audio purchases may be non-refundable after files have been delivered.</p>
            </div>
            <div>
              <p className="font-black text-zinc-300 uppercase mb-1">5. Usage</p>
              <p>Buyers must comply with the license associated with each purchase.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
