import React from 'react';
import { NavLink } from 'react-router-dom';
import { Music, Layers, Settings, Package, TrendingUp, Briefcase, PlaySquare, Globe, Mail, Users, PhoneCall, ShoppingCart, FileText, Video } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarLinkProps {
  icon: React.ReactNode;
  label: string;
  to: string;
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ icon, label, to }) => (
  <NavLink
    to={to}
    className={({ isActive }) => cn(
      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200",
      isActive 
        ? "bg-zinc-800 text-white border-l-2 border-red-600 pl-2" 
        : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
    )}
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);

export const Sidebar: React.FC = () => {
  return (
    <aside className="fixed left-0 top-[68px] bottom-[82px] w-[210px] bg-zinc-950 border-r border-zinc-900 overflow-y-auto hidden xl:block p-4">
      <div className="space-y-6">
        <div>
          <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest px-3 mb-2">My Store</p>
          <div className="space-y-1">
            <SidebarLink icon={<Globe className="w-4 h-4" />} label="1. Profile" to="/profile" />
            <SidebarLink icon={<PlaySquare className="w-4 h-4" />} label="2. Full Player" to="/player" />
            <SidebarLink icon={<Music className="w-4 h-4" />} label="3. Storefront" to="/store" />
            <SidebarLink icon={<Settings className="w-4 h-4" />} label="4. Services" to="/services" />
            <SidebarLink icon={<Package className="w-4 h-4" />} label="5. Beat Packs" to="/packs" />
            <SidebarLink icon={<Layers className="w-4 h-4" />} label="6. Bundles" to="/bundles" />
            <SidebarLink icon={<ShoppingCart className="w-4 h-4" />} label="7. Merch Store" to="/merch" />
            <SidebarLink icon={<FileText className="w-4 h-4" />} label="8. Terms" to="/terms" />
            <SidebarLink icon={<Video className="w-4 h-4" />} label="9. Videos" to="/videos" />
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest px-3 mb-2">Explore</p>
          <div className="space-y-1">
            <SidebarLink icon={<TrendingUp className="w-4 h-4" />} label="Top Tracks" to="/collections" />
            <SidebarLink icon={<Briefcase className="w-4 h-4" />} label="Projects" to="/" />
            <SidebarLink icon={<PlaySquare className="w-4 h-4" />} label="Playlist" to="/" />
            <SidebarLink icon={<Globe className="w-4 h-4" />} label="Distribution" to="/" />
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest px-3 mb-2">Connect</p>
          <div className="space-y-1">
            <SidebarLink icon={<Mail className="w-4 h-4" />} label="Messages" to="/" />
            <SidebarLink icon={<Users className="w-4 h-4" />} label="Fans" to="/" />
            <SidebarLink icon={<PhoneCall className="w-4 h-4" />} label="Contact" to="/contact" />
          </div>
        </div>
      </div>

      <div className="mt-8 p-4 rounded-xl border border-zinc-800 text-center bg-gradient-to-b from-zinc-900/50 to-transparent">
        <p className="text-xs text-zinc-500 mb-1">Upgrade To</p>
        <p className="text-lg font-black text-white mb-3 tracking-tighter">🔥 PRO</p>
        <button className="w-full py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition-colors">
          Upgrade Now
        </button>
      </div>
    </aside>
  );
};
