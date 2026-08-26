import React, { useState, useEffect } from 'react';
import { Upload, Trophy, CheckCircle2, Clock, Settings, ShieldCheck, Zap, Save, Trash2, Plus, Play } from 'lucide-react';
import { cn } from '../lib/utils';
import { useSettings } from '../context/SettingsContext';
import { motion, AnimatePresence } from 'motion/react';
import { AdminMilestones } from '../components/AdminMilestones';
import { EnterprisePowerFeatures } from '../components/EnterprisePowerFeatures';
import { usePersistentBeats } from '../context/TracksContext';
import { fileToBase64 } from '../lib/file-utils';

import { usePersistentPacks } from '../context/PacksContext';

const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'uploader' | 'settings' | 'youtube' | 'milestones' | 'flash_sale' | 'bundles' | 'enterprise'>('uploader');
  const { settings, updateSettings } = useSettings();
  
  // Beat uploader state
  const { beats, setBeats } = usePersistentBeats();
  const [newTrackTitle, setNewTrackTitle] = useState('');
  const [newTrackCover, setNewTrackCover] = useState<File | null>(null);
  const [newTrackAudio, setNewTrackAudio] = useState<File | null>(null);
  const [newTrackUntagged, setNewTrackUntagged] = useState<File | null>(null);
  const [newTrackZip, setNewTrackZip] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  // Pack uploader state
  const { packs, setPacks } = usePersistentPacks();
  const [newPackTitle, setNewPackTitle] = useState('');
  const [newPackPrice, setNewPackPrice] = useState('');
  const [newPackCover, setNewPackCover] = useState<File | null>(null);
  const [newPackZip, setNewPackZip] = useState<File | null>(null);
  const [packUploadStatus, setPackUploadStatus] = useState<string | null>(null);

  const [formData, setFormData] = useState(settings);
  const [isSaved, setIsSaved] = useState(false);

  const [newVideoId, setNewVideoId] = useState('');
  const [newVideoTitle, setNewVideoTitle] = useState('');
  const [newVideoViews, setNewVideoViews] = useState('');
  const [newVideoDate, setNewVideoDate] = useState('');

  // Bundle Maker state
  const [newBundleName, setNewBundleName] = useState('');
  const [newBundlePrice, setNewBundlePrice] = useState('');
  const [selectedPackIds, setSelectedPackIds] = useState<string[]>([]);

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  const handleSaveSettings = () => {
    updateSettings(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handlePublishBeat = async () => {
    if (!newTrackTitle || !newTrackCover || !newTrackAudio || !newTrackUntagged || !newTrackZip) {
      setUploadStatus("Error: All fields (Title, Cover, Audio, Untagged, ZIP) are required");
      return;
    }
    
    setUploadStatus("Uploading...");
    
    try {
      const artworkDataUrl = await fileToBase64(newTrackCover);
      const audioDataUrl = await fileToBase64(newTrackAudio);
      const untaggedDataUrl = await fileToBase64(newTrackUntagged);
      const zipDataUrl = await fileToBase64(newTrackZip);
      
      const newBeat = {
        id: Date.now().toString(),
        title: newTrackTitle,
        producer: "Pyrex Spinna",
        bpm: 140,
        duration: "3:00",
        tags: ["New", "Trap"],
        price: 29.99,
        plays: "0",
        isNew: true,
        artwork: artworkDataUrl,
        audioUrl: audioDataUrl,
        untaggedUrl: untaggedDataUrl,
        zipUrl: zipDataUrl,
        isHighQuality: true
      };

      setBeats(prev => [newBeat, ...prev]);
      
      setUploadStatus("Success! Beat published.");
      setNewTrackTitle('');
      setNewTrackCover(null);
      setNewTrackAudio(null);
      setNewTrackUntagged(null);
      setNewTrackZip(null);
      
      setTimeout(() => setUploadStatus(null), 3000);
    } catch (e) {
      console.error(e);
      setUploadStatus("Error: Failed to process files.");
    }
  };

  const handlePublishPack = async () => {
    if (!newPackTitle || !newPackPrice) {
      setPackUploadStatus("Error: Title and Price are required");
      return;
    }
    
    setPackUploadStatus("Uploading Pack...");
    
    try {
      let artworkDataUrl = undefined;
      if (newPackCover) {
        artworkDataUrl = await fileToBase64(newPackCover);
      }

      let zipDataUrl = undefined;
      if (newPackZip) {
        zipDataUrl = await fileToBase64(newPackZip);
      }
      
      const newPack = {
        id: "pack-" + Date.now().toString(),
        name: newPackTitle,
        trackCount: 15,
        price: parseFloat(newPackPrice) || 29.99,
        color: "bg-red-900", // default
        coverImage: artworkDataUrl,
        fileUrl: zipDataUrl
      };

      setPacks(prev => [newPack, ...prev]);
      
      setPackUploadStatus("Success! Pack published.");
      setNewPackTitle('');
      setNewPackPrice('');
      setNewPackCover(null);
      setNewPackZip(null);
      
      setTimeout(() => setPackUploadStatus(null), 3000);
    } catch (e) {
      console.error(e);
      setPackUploadStatus("Error: Failed to process files.");
    }
  };

  return (
    <div className="w-full min-h-screen text-white relative">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 py-16 relative z-10">
        
        {/* Top Header & Mode Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-[#1f2937] pb-8 mb-10 gap-6">
          <div>
            <div className="text-[0.75rem] text-[#9ca3af] font-black uppercase tracking-[0.2em]">PYREXSPINNA DASHBOARD</div>
            <h1 className="text-[2.2rem] font-extrabold tracking-tight uppercase mt-1">Store Management Hub</h1>
          </div>
          <div className="flex bg-[#111827] p-1.5 rounded-xl border border-[#1f2937] gap-2">
            <button 
              onClick={() => setActiveTab('uploader')}
              className={cn(
                "px-6 py-2.5 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all",
                activeTab === 'uploader' ? "bg-[#dc2626] text-white" : "text-[#4b5563] hover:text-white"
              )}
            >
              Uploader Wizard
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={cn(
                "px-6 py-2.5 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all",
                activeTab === 'settings' ? "bg-[#dc2626] text-white" : "text-[#4b5563] hover:text-white"
              )}
            >
              Profile Settings
            </button>
            <button 
              onClick={() => setActiveTab('youtube')}
              className={cn(
                "px-6 py-2.5 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all",
                activeTab === 'youtube' ? "bg-[#dc2626] text-white" : "text-[#4b5563] hover:text-white"
              )}
            >
              YouTube Embed
            </button>
            <button 
              onClick={() => setActiveTab('milestones')}
              className={cn(
                "px-6 py-2.5 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all",
                activeTab === 'milestones' ? "bg-[#dc2626] text-white" : "text-[#4b5563] hover:text-white"
              )}
            >
              Milestone Plaques
            </button>
            <button 
              onClick={() => setActiveTab('flash_sale')}
              className={cn(
                "px-6 py-2.5 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all",
                activeTab === 'flash_sale' ? "bg-[#dc2626] text-white" : "text-[#4b5563] hover:text-white"
              )}
            >
              Create Flash Sale
            </button>
            <button 
              onClick={() => setActiveTab('bundles')}
              className={cn(
                "px-6 py-2.5 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all",
                activeTab === 'bundles' ? "bg-[#dc2626] text-white" : "text-[#4b5563] hover:text-white"
              )}
            >
              Bundle Maker
            </button>
            <button 
              onClick={() => setActiveTab('enterprise')}
              className={cn(
                "px-6 py-2.5 rounded-lg font-black text-[10px] uppercase tracking-widest transition-all",
                activeTab === 'enterprise' ? "bg-[#dc2626] text-white" : "text-[#4b5563] hover:text-white"
              )}
            >
              Enterprise Toolkit
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'uploader' ? (
            <motion.div 
              key="uploader"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {/* Wizard Step Tracker */}
              <div className="flex justify-between items-center bg-[#111827] border border-[#1f2937] p-4 md:p-6 rounded-lg mb-10 overflow-x-auto whitespace-nowrap gap-4 no-scrollbar">
                {[
                  { id: 1, label: 'Files & Artwork', active: true },
                  { id: 2, label: 'Basic Info' },
                  { id: 3, label: 'Metadata' },
                  { id: 4, label: 'Pricing' },
                  { id: 5, label: 'Advanced' },
                  { id: 6, label: 'Marketing' },
                  { id: 7, label: 'Review' }
                ].map((step, index) => (
                  <React.Fragment key={step.id}>
                    <div className={cn(
                      "flex items-center gap-3 text-[0.85rem] font-bold shrink-0",
                      step.active ? "text-white" : "text-[#4b5563]"
                    )}>
                      <span className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-[0.7rem] transition-colors",
                        step.active ? "bg-[#dc2626] text-white" : "bg-[#1f2937] text-[#4b5563]"
                      )}>
                        {step.id}
                      </span>
                      {step.label}
                    </div>
                    {index < 6 && <span className="text-[#1f2937] shrink-0 font-light">───</span>}
                  </React.Fragment>
                ))}
              </div>

              {/* Main Wizard Content Split */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-8 flex flex-col gap-6 shadow-2xl">
                  <h3 className="text-xl font-bold text-white uppercase italic tracking-tight flex justify-between items-center">
                    Single Beat Files & Audio Hub
                    {uploadStatus && <span className="text-xs text-green-400 font-medium normal-case tracking-normal">{uploadStatus}</span>}
                  </h3>
                  
                  <label className="bg-transparent border border-dashed border-[#374151] p-10 rounded-lg text-center cursor-pointer hover:border-zinc-500 transition-colors flex flex-col items-center gap-3">
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => e.target.files && setNewTrackCover(e.target.files[0])}
                    />
                    <Upload className="w-6 h-6 text-[#374151]" />
                    <span className="text-[0.8rem] text-[#9ca3af] font-bold uppercase tracking-tight">
                      {newTrackCover ? newTrackCover.name : "Track Cover Artwork (Square 3000x3000px)"}
                    </span>
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Audio Upload */}
                    <label className="bg-transparent border border-dashed border-[#374151] p-4 rounded-lg text-center cursor-pointer hover:border-zinc-500 transition-colors col-span-2">
                      <input 
                        type="file" 
                        accept="audio/*" 
                        className="hidden" 
                        onChange={(e) => e.target.files && setNewTrackAudio(e.target.files[0])}
                      />
                      <div className="text-[0.75rem] font-extrabold text-white uppercase tracking-tight">Tagged Beat (.MP3/.WAV)</div>
                      <div className="text-[0.65rem] text-[#9ca3af] font-bold mt-1 uppercase">
                        {newTrackAudio ? newTrackAudio.name : "Required"}
                      </div>
                    </label>
                    {/* Untagged Upload */}
                    <label className="bg-transparent border border-dashed border-[#374151] p-4 rounded-lg text-center cursor-pointer hover:border-zinc-500 transition-colors col-span-2">
                      <input 
                        type="file" 
                        accept="audio/*" 
                        className="hidden" 
                        onChange={(e) => e.target.files && setNewTrackUntagged(e.target.files[0])}
                      />
                      <div className="text-[0.75rem] font-extrabold text-white uppercase tracking-tight">Untagged Beat (.MP3/.WAV)</div>
                      <div className="text-[0.65rem] text-[#9ca3af] font-bold mt-1 uppercase">
                        {newTrackUntagged ? newTrackUntagged.name : "Required"}
                      </div>
                    </label>
                    {/* Zip Upload */}
                    <label className="bg-transparent border border-dashed border-[#374151] p-4 rounded-lg text-center cursor-pointer hover:border-zinc-500 transition-colors col-span-2">
                      <input 
                        type="file" 
                        accept=".zip,.rar" 
                        className="hidden" 
                        onChange={(e) => e.target.files && setNewTrackZip(e.target.files[0])}
                      />
                      <div className="text-[0.75rem] font-extrabold text-white uppercase tracking-tight">Stems ZIP File</div>
                      <div className="text-[0.65rem] text-[#9ca3af] font-bold mt-1 uppercase">
                        {newTrackZip ? newTrackZip.name : "Required"}
                      </div>
                    </label>
                  </div>
                  
                  <input 
                    type="text" 
                    placeholder="Track Title (Required)" 
                    className="bg-transparent border border-[#374151] p-4 rounded-lg text-white text-[0.9rem] outline-none focus:border-white transition-colors" 
                    value={newTrackTitle}
                    onChange={(e) => setNewTrackTitle(e.target.value)}
                  />
                  
                  <button 
                    onClick={handlePublishBeat}
                    className="bg-white text-[#111] font-black p-4 rounded-md uppercase tracking-[0.1em] text-xs hover:bg-zinc-200 transition-colors mt-auto shadow-lg"
                  >
                    PUBLISH BEAT
                  </button>
                </div>
                <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-8 flex flex-col gap-6 shadow-2xl">
                  <h3 className="text-xl font-bold text-white uppercase italic tracking-tight flex justify-between items-center">
                    Beat Pack / Bundle Pipeline
                    {packUploadStatus && <span className="text-xs text-green-400 font-medium normal-case tracking-normal">{packUploadStatus}</span>}
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <label className="bg-transparent border border-dashed border-[#374151] p-8 rounded-lg text-center cursor-pointer hover:border-zinc-500 transition-colors flex flex-col items-center justify-center gap-3">
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => e.target.files && setNewPackCover(e.target.files[0])}
                      />
                      <Upload className="w-5 h-5 text-[#374151]" />
                      <span className="text-[0.7rem] text-[#9ca3af] font-bold uppercase tracking-tight">
                        {newPackCover ? newPackCover.name : "Pack Cover"}
                      </span>
                    </label>
                    <label className="bg-transparent border border-dashed border-[#374151] p-8 rounded-lg text-center cursor-pointer hover:border-zinc-500 transition-colors flex flex-col items-center justify-center gap-3">
                      <input 
                        type="file" 
                        accept=".zip,.rar" 
                        className="hidden" 
                        onChange={(e) => e.target.files && setNewPackZip(e.target.files[0])}
                      />
                      <Upload className="w-5 h-5 text-[#374151]" />
                      <span className="text-[0.7rem] text-[#9ca3af] font-bold uppercase tracking-tight">
                        {newPackZip ? newPackZip.name : "ZIP File"}
                      </span>
                    </label>
                  </div>
                  
                  <input 
                    type="text" 
                    placeholder="Pack Title (Required)" 
                    className="bg-transparent border border-[#374151] p-4 rounded-lg text-white text-[0.9rem] outline-none focus:border-white transition-colors" 
                    value={newPackTitle}
                    onChange={(e) => setNewPackTitle(e.target.value)}
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Pack Price (e.g. 49.99)" 
                      className="bg-transparent border border-[#374151] p-4 rounded-lg text-white text-[0.9rem] outline-none focus:border-white transition-colors" 
                      value={newPackPrice}
                      onChange={(e) => setNewPackPrice(e.target.value)}
                    />
                    <input type="text" placeholder="Optional external URL" className="bg-transparent border border-[#374151] p-4 rounded-lg text-white text-[0.9rem] outline-none focus:border-white transition-colors" disabled />
                  </div>
                  
                  <button 
                    onClick={handlePublishPack}
                    className="bg-[#dc2626] text-white font-black p-4 rounded-md uppercase tracking-[0.1em] text-xs hover:bg-red-700 transition-colors mt-auto shadow-lg"
                  >
                    PUBLISH BEAT PACK
                  </button>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'settings' ? (
            <motion.div 
              key="settings"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-white border-2 border-[#dc2626] rounded-2xl p-8 md:p-10 shadow-[0_15px_35px_rgba(220,38,38,0.15)] text-[#111827]">
                <div className="flex justify-between items-center mb-8 border-b border-[#fecaca] pb-4">
                  <div>
                    <div className="text-[10px] text-[#dc2626] font-black uppercase tracking-[0.15em] mb-1 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> DASHBOARD CONTROLS
                    </div>
                    <h3 className="text-2xl font-black text-[#111827] uppercase italic">Profile & Payment Settings</h3>
                  </div>
                  <span className="bg-[#fef2f2] text-[#dc2626] px-3 py-1.5 rounded-md font-black text-[10px] border border-[#f87171] flex items-center gap-1">
                    <Zap className="w-3 h-3 fill-current" /> LIVE SYNC
                  </span>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block font-black text-[11px] uppercase tracking-wider mb-2 text-[#374151]">PayPal Email</label>
                    <input 
                      type="email" 
                      value={formData.paypalEmail}
                      onChange={(e) => setFormData({ ...formData, paypalEmail: e.target.value })}
                      className="w-full bg-[#f9fafb] border border-[#d1d5db] p-4 rounded-xl text-sm font-bold outline-none focus:border-[#dc2626]" 
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block font-black text-[11px] uppercase tracking-wider mb-2 text-[#374151]">Profile Banner Artwork</label>
                      <div className="flex flex-col gap-3">
                        <div 
                          onClick={() => document.getElementById('banner-upload')?.click()}
                          className="bg-[#f9fafb] border-2 border-dashed border-[#d1d5db] p-8 rounded-xl text-center cursor-pointer hover:border-[#dc2626] hover:bg-[#fef2f2] transition-all group overflow-hidden relative min-h-[120px] flex flex-col items-center justify-center gap-2"
                        >
                          {formData.bannerUrl ? (
                            <>
                              <img src={formData.bannerUrl} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity" />
                              <div className="relative z-10 flex flex-col items-center gap-2">
                                <Upload className="w-6 h-6 text-[#dc2626]" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-[#111827]">Change Banner</span>
                              </div>
                            </>
                          ) : (
                            <>
                              <Upload className="w-6 h-6 text-[#9ca3af] group-hover:text-[#dc2626]" />
                              <span className="text-[10px] font-black uppercase tracking-widest text-[#9ca3af] group-hover:text-[#111827]">Click to Upload Banner</span>
                            </>
                          )}
                          <input 
                            id="banner-upload"
                            type="file" 
                            accept="image/*"
                            className="hidden" 
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  setFormData({ ...formData, bannerUrl: reader.result as string });
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block font-black text-[11px] uppercase tracking-wider mb-2 text-[#374151]">Profile Picture (Avatar)</label>
                      <div className="flex flex-col gap-3">
                        <div 
                          onClick={() => document.getElementById('profile-pic-upload')?.click()}
                          className="bg-[#f9fafb] border-2 border-dashed border-[#d1d5db] p-8 rounded-xl text-center cursor-pointer hover:border-[#dc2626] hover:bg-[#fef2f2] transition-all group overflow-hidden relative min-h-[120px] flex flex-col items-center justify-center gap-2"
                        >
                          {formData.profilePicUrl ? (
                            <div className="relative z-10 flex flex-col items-center gap-3">
                              <div className="w-16 h-16 shrink-0 aspect-square rounded-full overflow-hidden border-2 border-[#dc2626] shadow-lg">
                                <img src={formData.profilePicUrl} alt="Avatar" className="w-full h-full object-cover" />
                              </div>
                              <span className="text-[10px] font-black uppercase tracking-widest text-[#111827]">Change Profile Picture</span>
                            </div>
                          ) : (
                            <>
                              <Upload className="w-6 h-6 text-[#9ca3af] group-hover:text-[#dc2626]" />
                              <span className="text-[10px] font-black uppercase tracking-widest text-[#9ca3af] group-hover:text-[#111827]">Click to Upload Avatar</span>
                            </>
                          )}
                          <input 
                            id="profile-pic-upload"
                            type="file" 
                            accept="image/*"
                            className="hidden" 
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  setFormData({ ...formData, profilePicUrl: reader.result as string });
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-black text-[11px] uppercase tracking-wider mb-2 text-[#374151]">Hardware / DAW</label>
                      <input 
                        type="text" 
                        value={formData.hardware}
                        onChange={(e) => setFormData({ ...formData, hardware: e.target.value })}
                        placeholder="e.g. FL Studio, MPC, Moog"
                        className="w-full bg-[#f9fafb] border border-[#d1d5db] p-4 rounded-xl text-sm font-bold outline-none focus:border-[#dc2626]" 
                      />
                    </div>
                    <div>
                      <label className="block font-black text-[11px] uppercase tracking-wider mb-2 text-[#374151]">Member Since</label>
                      <input 
                        type="text" 
                        value={formData.memberSince}
                        onChange={(e) => setFormData({ ...formData, memberSince: e.target.value })}
                        placeholder="e.g. Sept 2024"
                        className="w-full bg-[#f9fafb] border border-[#d1d5db] p-4 rounded-xl text-sm font-bold outline-none focus:border-[#dc2626]" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-black text-[11px] uppercase tracking-wider mb-2 text-[#374151]">Producer Tagline</label>
                    <input 
                      type="text" 
                      value={formData.tagline}
                      onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                      className="w-full bg-[#f9fafb] border border-[#d1d5db] p-4 rounded-xl text-sm font-bold outline-none focus:border-[#dc2626]" 
                    />
                  </div>
                  <div>
                    <label className="block font-black text-[11px] uppercase tracking-wider mb-2 text-[#374151]">Biography</label>
                    <textarea 
                      rows={3} 
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      className="w-full bg-[#f9fafb] border border-[#d1d5db] p-4 rounded-xl text-sm font-bold outline-none focus:border-[#dc2626] resize-none" 
                    />
                  </div>
                  <button 
                    onClick={handleSaveSettings}
                    className="w-full bg-[#dc2626] text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-[0_4px_12px_rgba(220,38,38,0.3)] transition-all flex items-center justify-center gap-2"
                  >
                    {isSaved ? <><CheckCircle2 className="w-5 h-5" /> SAVED</> : <><Save className="w-5 h-5" /> SAVE CHANGES</>}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'youtube' ? (
            <motion.div 
              key="youtube"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              {/* Section 1: Manage Featured Video */}
              <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-8 shadow-2xl space-y-6">
                <div>
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tight flex items-center gap-2">
                    📺 Featured Video Player
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">This video will play as the main hero video at the top of your gallery.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <input 
                    type="text" 
                    value={formData.videoUrl}
                    onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                    placeholder="Enter YouTube Video ID (e.g. sT6G-uJkP9o)"
                    className="flex-1 bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                  />
                  <button 
                    onClick={handleSaveSettings}
                    className="bg-[#dc2626] text-white px-6 py-3.5 rounded-lg font-black text-xs uppercase tracking-widest transition-all hover:bg-red-700 flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" /> SAVE FEATURED ID
                  </button>
                </div>

                {formData.videoUrl && (
                  <div className="aspect-video w-full max-w-md mx-auto bg-zinc-950 rounded-lg overflow-hidden border border-[#1f2937] mt-4 relative">
                    <iframe
                      src={`https://www.youtube.com/embed/${formData.videoUrl}`}
                      title="Featured Video Preview"
                      frameBorder="0"
                      className="w-full h-full"
                    ></iframe>
                  </div>
                )}
              </div>

              {/* Section 2: Add New Video to Playlist */}
              <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-8 shadow-2xl space-y-6">
                <div>
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tight flex items-center gap-2">
                    ➕ Add Video to Gallery Playlist
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">Add additional videos to the side playlist on your Videos page.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">YouTube Video ID or URL</label>
                    <input 
                      type="text" 
                      value={newVideoId}
                      onChange={(e) => setNewVideoId(e.target.value)}
                      placeholder="e.g. -d_opU4SNfs"
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Video Title</label>
                    <input 
                      type="text" 
                      value={newVideoTitle}
                      onChange={(e) => setNewVideoTitle(e.target.value)}
                      placeholder="e.g. FL Studio Melody Masterclass"
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">View Count (e.g. 50K, 12.4K)</label>
                    <input 
                      type="text" 
                      value={newVideoViews}
                      onChange={(e) => setNewVideoViews(e.target.value)}
                      placeholder="e.g. 142K"
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Release Date description</label>
                    <input 
                      type="text" 
                      value={newVideoDate}
                      onChange={(e) => setNewVideoDate(e.target.value)}
                      placeholder="e.g. 2 months ago"
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>
                </div>

                <button 
                  onClick={() => {
                    if (!newVideoId || !newVideoTitle) {
                      alert('Please specify at least a Video ID and a Title.');
                      return;
                    }
                    const newVideoItem = {
                      id: newVideoId,
                      title: newVideoTitle,
                      views: newVideoViews || '0',
                      date: newVideoDate || 'Just now'
                    };
                    const updatedVideos = [...(formData.youtubeVideos || []), newVideoItem];
                    setFormData({ ...formData, youtubeVideos: updatedVideos });
                    updateSettings({ youtubeVideos: updatedVideos });
                    // Clear inputs
                    setNewVideoId('');
                    setNewVideoTitle('');
                    setNewVideoViews('');
                    setNewVideoDate('');
                  }}
                  className="w-full bg-[#22c55e] text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-[0_4px_12px_rgba(34,197,94,0.25)] transition-all flex items-center justify-center gap-2 hover:bg-green-600"
                >
                  <Plus className="w-4 h-4" /> ADD VIDEO TO GALLERY
                </button>
              </div>

              {/* Section 3: Manage Playlist Gallery */}
              <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-8 shadow-2xl space-y-6">
                <div>
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tight flex items-center gap-2">
                    🎥 Playlist Gallery Videos ({formData.youtubeVideos?.length || 0})
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">Reorder or delete videos currently present in your video gallery.</p>
                </div>

                <div className="space-y-3">
                  {(formData.youtubeVideos || []).map((video, index) => (
                    <div key={index} className="flex items-center justify-between bg-transparent border border-[#1f2937] p-4 rounded-lg gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-16 h-10 bg-zinc-950 rounded-md overflow-hidden shrink-0 border border-zinc-800">
                          <img 
                            src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`} 
                            alt="thumb" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-black text-white uppercase truncate">{video.title}</div>
                          <div className="text-[9px] text-zinc-500 font-bold uppercase mt-0.5">{video.views} views • {video.date}</div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          const updatedVideos = (formData.youtubeVideos || []).filter((_, idx) => idx !== index);
                          setFormData({ ...formData, youtubeVideos: updatedVideos });
                          updateSettings({ youtubeVideos: updatedVideos });
                        }}
                        className="p-2.5 bg-red-650/10 hover:bg-red-600/20 text-red-500 rounded-lg transition-colors border border-red-500/10"
                        title="Delete video"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  {(!formData.youtubeVideos || formData.youtubeVideos.length === 0) && (
                    <div className="text-center py-6 text-xs text-zinc-500 font-bold uppercase tracking-widest">
                      No additional videos in playlist. Add one above!
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'milestones' ? (
            <motion.div 
              key="milestones"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-5xl mx-auto"
            >
              <AdminMilestones />
            </motion.div>
          ) : activeTab === 'flash_sale' ? (
            <motion.div 
              key="flash_sale"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-8 shadow-2xl space-y-6">
                <div className="flex justify-between items-center border-b border-[#1f2937] pb-4">
                  <div>
                    <h3 className="text-xl font-black text-white uppercase italic tracking-tight flex items-center gap-2">
                      🔥 Dynamic Flash Sale Studio
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">Configure and release real-time price promotions instantly across the storefront.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextActive = !formData.flashSaleActive;
                      setFormData({ ...formData, flashSaleActive: nextActive });
                      updateSettings({ flashSaleActive: nextActive });
                    }}
                    className={cn(
                      "px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-colors",
                      formData.flashSaleActive ? "bg-[#22c55e] text-white" : "bg-[#374151] text-zinc-400"
                    )}
                  >
                    {formData.flashSaleActive ? "ACTIVE ON STOREFRONT" : "INACTIVE (MUTED)"}
                  </button>
                </div>

                {/* Preconfigured Fast Presets */}
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Launch a preset offer:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const preset = {
                          flashSaleHeadline: "🔥 3 FOR 1 FLASH SALE",
                          flashSaleDescription: "Limited time offer: get 3 professional beats for the price of one.",
                          flashSaleSinglePrice: "$49.99",
                          flashSaleBundleDesc: "3 Beats for 1",
                          flashSaleBundlePrice: "$49.99",
                          flashSaleActive: true
                        };
                        setFormData({
                          ...formData,
                          ...preset
                        });
                        updateSettings(preset);
                      }}
                      className="bg-transparent border border-[#1f2937] hover:border-red-500 hover:bg-red-950/10 p-3.5 rounded-lg text-left transition-all group"
                    >
                      <div className="text-[10px] font-black text-red-500 uppercase tracking-widest">3 Beats for 1 Price</div>
                      <div className="text-xs font-medium text-zinc-300 mt-1">Get 3 beats for $49.99</div>
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        const preset = {
                          flashSaleHeadline: "🚨 BOGO FLASH DEAL",
                          flashSaleDescription: "Buy any premium untagged beat and receive a second beat 100% free.",
                          flashSaleSinglePrice: "$29.99",
                          flashSaleBundleDesc: "BOGO Deal",
                          flashSaleBundlePrice: "$29.99",
                          flashSaleActive: true
                        };
                        setFormData({
                          ...formData,
                          ...preset
                        });
                        updateSettings(preset);
                      }}
                      className="bg-transparent border border-[#1f2937] hover:border-red-500 hover:bg-red-950/10 p-3.5 rounded-lg text-left transition-all group"
                    >
                      <div className="text-[10px] font-black text-red-500 uppercase tracking-widest">BOGO (Buy 1 Get 1)</div>
                      <div className="text-xs font-medium text-zinc-300 mt-1">BOGO for only $29.99</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const preset = {
                          flashSaleHeadline: "👑 VIP PLATINUM PACK",
                          flashSaleDescription: "Unlock our exclusive custom producer bundle with 4 master stems.",
                          flashSaleSinglePrice: "$39.99",
                          flashSaleBundleDesc: "4-Beat Bundle",
                          flashSaleBundlePrice: "$55.99",
                          flashSaleActive: true
                        };
                        setFormData({
                          ...formData,
                          ...preset
                        });
                        updateSettings(preset);
                      }}
                      className="bg-transparent border border-[#1f2937] hover:border-red-500 hover:bg-red-950/10 p-3.5 rounded-lg text-left transition-all group"
                    >
                      <div className="text-[10px] font-black text-red-500 uppercase tracking-widest">Platinum Stem Pack</div>
                      <div className="text-xs font-medium text-zinc-300 mt-1">Stems deal for $55.99</div>
                    </button>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Flash Sale Banner Headline</label>
                    <input 
                      type="text" 
                      value={formData.flashSaleHeadline}
                      onChange={(e) => setFormData({ ...formData, flashSaleHeadline: e.target.value })}
                      placeholder="e.g. 🚨 VIP FLASH SALE DROP"
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Sale Brief Description</label>
                    <input 
                      type="text" 
                      value={formData.flashSaleDescription}
                      onChange={(e) => setFormData({ ...formData, flashSaleDescription: e.target.value })}
                      placeholder="e.g. New trap beats & custom bundles available."
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Single Beat Price</label>
                    <input 
                      type="text" 
                      value={formData.flashSaleSinglePrice}
                      onChange={(e) => setFormData({ ...formData, flashSaleSinglePrice: e.target.value })}
                      placeholder="e.g. $29.99"
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Bundle Offer Label / Title</label>
                    <input 
                      type="text" 
                      value={formData.flashSaleBundleDesc}
                      onChange={(e) => setFormData({ ...formData, flashSaleBundleDesc: e.target.value })}
                      placeholder="e.g. 3 Beats Deal, 4-Beat Pack"
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Bundle Price</label>
                    <input 
                      type="text" 
                      value={formData.flashSaleBundlePrice}
                      onChange={(e) => setFormData({ ...formData, flashSaleBundlePrice: e.target.value })}
                      placeholder="e.g. $55.99"
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Promotion Expiration Time</label>
                    <input 
                      type="datetime-local" 
                      value={formData.flashSaleEndsAt}
                      onChange={(e) => setFormData({ ...formData, flashSaleEndsAt: e.target.value })}
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={handleSaveSettings}
                    className="w-full bg-[#dc2626] text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-[0_4px_12px_rgba(220,38,38,0.3)] transition-all flex items-center justify-center gap-2 hover:bg-red-700"
                  >
                    {isSaved ? <><CheckCircle2 className="w-5 h-5" /> FLASH SALE PUBLISHED!</> : <><Save className="w-5 h-5" /> PUBLISH FLASH SALE TO STOREFRONT</>}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'bundles' ? (
            <motion.div 
              key="bundles"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-8 shadow-2xl space-y-6">
                <div>
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tight flex items-center gap-2">
                    📦 Beat Pack Bundle Maker
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">Select existing beat packs and combine them into a single bundle for the Bundles page.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Bundle Name</label>
                    <input 
                      type="text" 
                      value={newBundleName}
                      onChange={(e) => setNewBundleName(e.target.value)}
                      placeholder="e.g. Starter Pack, Master Bundle"
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Bundle Price ($)</label>
                    <input 
                      type="number" 
                      value={newBundlePrice}
                      onChange={(e) => setNewBundlePrice(e.target.value)}
                      placeholder="e.g. 59.99"
                      className="w-full bg-transparent border border-[#1f2937] p-3.5 rounded-lg text-white text-[0.85rem] outline-none focus:border-red-500 transition-colors" 
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">Select Packs to Include</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {packs.map((pack) => (
                      <div 
                        key={pack.id} 
                        onClick={() => {
                          if (selectedPackIds.includes(pack.id)) {
                            setSelectedPackIds(selectedPackIds.filter(id => id !== pack.id));
                          } else {
                            setSelectedPackIds([...selectedPackIds, pack.id]);
                          }
                        }}
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
                          selectedPackIds.includes(pack.id) 
                            ? "bg-red-500/10 border-red-500" 
                            : "bg-transparent border-[#1f2937] hover:border-zinc-500"
                        )}
                      >
                        <div className={cn(
                          "w-5 h-5 rounded flex items-center justify-center shrink-0 border",
                          selectedPackIds.includes(pack.id) ? "bg-red-500 border-red-500" : "bg-[#111827] border-[#374151]"
                        )}>
                          {selectedPackIds.includes(pack.id) && <CheckCircle2 className="w-3 h-3 text-white" />}
                        </div>
                        <div className="text-xs font-bold uppercase truncate">{pack.name}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => {
                    if (!newBundleName || !newBundlePrice || selectedPackIds.length === 0) {
                      alert('Please provide a name, price, and select at least one pack.');
                      return;
                    }
                    const newBundle = {
                      id: 'bundle_' + Date.now().toString(),
                      name: newBundleName,
                      price: parseFloat(newBundlePrice),
                      packIds: selectedPackIds
                    };
                    const updatedBundles = [...(formData.customBundles || []), newBundle];
                    setFormData({ ...formData, customBundles: updatedBundles });
                    updateSettings({ customBundles: updatedBundles });
                    
                    // Reset form
                    setNewBundleName('');
                    setNewBundlePrice('');
                    setSelectedPackIds([]);
                  }}
                  className="w-full bg-[#dc2626] text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-[0_4px_12px_rgba(220,38,38,0.3)] transition-all flex items-center justify-center gap-2 hover:bg-red-700 mt-4"
                >
                  <Plus className="w-4 h-4" /> CREATE BUNDLE
                </button>
              </div>

              {/* Existing Bundles list */}
              <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-8 shadow-2xl space-y-6">
                <div>
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tight flex items-center gap-2">
                    📚 Active Bundles ({formData.customBundles?.length || 0})
                  </h3>
                </div>

                <div className="space-y-3">
                  {(formData.customBundles || []).map((bundle) => (
                    <div key={bundle.id} className="flex items-center justify-between bg-transparent border border-[#1f2937] p-4 rounded-lg gap-4">
                      <div className="min-w-0">
                        <div className="text-xs font-black text-white uppercase truncate">{bundle.name}</div>
                        <div className="text-[9px] text-zinc-500 font-bold uppercase mt-0.5">
                          ${bundle.price.toFixed(2)} • {bundle.packIds.length} Packs Included
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          const updatedBundles = (formData.customBundles || []).filter(b => b.id !== bundle.id);
                          setFormData({ ...formData, customBundles: updatedBundles });
                          updateSettings({ customBundles: updatedBundles });
                        }}
                        className="p-2.5 bg-red-650/10 hover:bg-red-600/20 text-red-500 rounded-lg transition-colors border border-red-500/10"
                        title="Delete bundle"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  {(!formData.customBundles || formData.customBundles.length === 0) && (
                    <div className="text-center py-6 text-xs text-zinc-500 font-bold uppercase tracking-widest">
                      No bundles created yet. Create one above!
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'enterprise' ? (
            <motion.div 
              key="enterprise"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <EnterprisePowerFeatures />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Global Milestone Footer */}
        <div className="mt-12 bg-[#111827] border border-[#1f2937] rounded-xl p-8 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-[#dc2626] rounded-full flex items-center justify-center font-bold text-2xl shadow-lg shadow-red-900/20">
              <Trophy className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="font-bold text-[1.1rem] text-white tracking-tight uppercase italic">Plaque Fulfillment Active</div>
              <div className="text-[#9ca3af] text-[0.8rem] font-black uppercase tracking-widest mt-1">Status: Handshake Initialized</div>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-[#9ca3af]"><Clock className="w-4 h-4" /><span className="text-[0.75rem] font-black uppercase tracking-widest">Target: Sept 9</span></div>
            <div className="flex items-center gap-2 text-[#22c55e]"><CheckCircle2 className="w-4 h-4" /><span className="font-black text-[0.75rem] uppercase tracking-widest">System Online</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
