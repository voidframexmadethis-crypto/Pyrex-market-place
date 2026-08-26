import React, { useEffect, useState } from 'react';
import { ExternalLink, Play, Video, Loader2, AlertCircle } from 'lucide-react';

interface YouTubeItem {
  title: string;
  link: string;
  pubDate: string;
  thumbnail: string;
  guid: string;
  author: string;
}

const VideosPage: React.FC = () => {
  const [videos, setVideos] = useState<YouTubeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // The extracted channel ID from https://youtube.com/@pyrexxspinna
  const CHANNEL_ID = 'UClSAd_oyyOHQeiUS3NnwS3g';
  const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
  const API_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}`;

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        
        if (data.status === 'ok') {
          setVideos(data.items || []);
        } else {
          setError('Failed to fetch videos from YouTube.');
        }
      } catch (err) {
        console.error('YouTube fetch error:', err);
        setError('Unable to load video feed at this time.');
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [API_URL]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getYouTubeId = (guid: string, link: string) => {
    if (guid && guid.includes('yt:video:')) {
      return guid.split('yt:video:')[1];
    }
    const match = link.match(/[?&]v=([^&]+)/);
    return match ? match[1] : '';
  };

  return (
    <div className="w-full min-h-screen bg-transparent pt-32 pb-24 text-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 space-y-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#1f2937] pb-8 gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-600/10 shadow-[0_0_30px_rgba(220,38,38,0.15)] border border-red-500/20">
                <Video className="w-6 h-6 text-red-500" />
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase italic">
                Studio <span className="text-red-500">Vision</span>
              </h1>
            </div>
            <p className="text-zinc-400 font-medium text-sm md:text-base leading-relaxed max-w-2xl uppercase tracking-widest">
              Watch the latest beat breakdowns, studio sessions, and exclusive content directly from the channel.
            </p>
          </div>
          
          <a 
            href="https://youtube.com/@pyrexxspinna?si=LjR5KiGh7cc8Y2mg" 
            target="_blank" 
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#111827] border border-[#1f2937] hover:border-red-500/50 hover:bg-red-950/20 text-white rounded-lg font-bold uppercase text-xs tracking-widest transition-all group shadow-lg"
          >
            <Video className="w-4 h-4 text-red-500 group-hover:scale-110 transition-transform" />
            Subscribe on YouTube
            <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-red-400 transition-colors" />
          </a>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="w-full min-h-[400px]">
          {loading ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-zinc-500 py-32 space-y-4">
              <Loader2 className="w-10 h-10 animate-spin text-red-500" />
              <div className="font-bold uppercase tracking-widest text-xs">Fetching Videos...</div>
            </div>
          ) : error ? (
            <div className="w-full bg-red-950/20 border border-red-900/50 rounded-2xl p-12 text-center flex flex-col items-center justify-center space-y-4">
              <AlertCircle className="w-12 h-12 text-red-500" />
              <h3 className="text-lg font-black uppercase tracking-widest text-white">{error}</h3>
              <p className="text-sm text-zinc-400 font-medium max-w-md mx-auto">Make sure your channel has public videos available or try refreshing the page later.</p>
            </div>
          ) : videos.length === 0 ? (
            <div className="w-full bg-[#111827] border border-[#1f2937] rounded-2xl p-16 text-center flex flex-col items-center justify-center space-y-6">
              <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center border border-zinc-800">
                <Video className="w-10 h-10 text-zinc-600" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black uppercase tracking-widest text-white">No Videos Found</h3>
                <p className="text-sm text-zinc-400 font-medium max-w-md mx-auto">
                  It looks like there aren't any videos on the channel yet, or the YouTube feed is temporarily unavailable.
                </p>
              </div>
              <a 
                href="https://youtube.com/@pyrexxspinna?si=LjR5KiGh7cc8Y2mg" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded font-bold uppercase text-xs tracking-widest transition-all"
              >
                Visit Channel directly
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((video, idx) => {
                const videoId = getYouTubeId(video.guid, video.link);
                const hqThumbnail = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : video.thumbnail;

                return (
                  <a 
                    key={idx}
                    href={video.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-[#111827] border border-[#1f2937] hover:border-red-500/50 rounded-xl overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(220,38,38,0.15)]"
                  >
                    {/* Thumbnail Container */}
                    <div className="aspect-video relative overflow-hidden bg-zinc-950 border-b border-[#1f2937]">
                      <img 
                        src={hqThumbnail} 
                        onError={(e) => {
                          // Fallback to standard thumbnail if maxresdefault doesn't exist
                          const target = e.target as HTMLImageElement;
                          target.src = video.thumbnail;
                        }}
                        alt={video.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                      
                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-red-600/90 flex items-center justify-center backdrop-blur-md shadow-xl transform scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                          <Play className="w-6 h-6 text-white fill-current translate-x-0.5" />
                        </div>
                      </div>

                      {/* YouTube Badge */}
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-md flex items-center gap-2 border border-white/10">
                        <Play className="w-4 h-4 text-red-500" />
                        <span className="text-[9px] font-black uppercase tracking-widest text-white">YouTube</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                      <h3 className="text-base font-bold text-white leading-snug line-clamp-2 group-hover:text-red-400 transition-colors">
                        {video.title}
                      </h3>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-[#1f2937]">
                        <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest flex items-center gap-1.5">
                          {video.author}
                        </span>
                        <span className="text-[10px] text-zinc-400 font-bold bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                          {formatDate(video.pubDate)}
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideosPage;

