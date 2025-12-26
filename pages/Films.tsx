
import React, { useState, useEffect } from 'react';
import { BRAND } from '../constants.tsx';
import { Play, Youtube, ExternalLink, Loader2, ArrowRight } from 'lucide-react';
import VideoModal from '../components/VideoModal.tsx';

interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  published: string;
}

const Films: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLatestVideos = async () => {
      setIsLoading(true);
      try {
        const channelId = 'UCv6G1mE_E1MvUfU7uI5f1RA';
        const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
        const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`);
        const data = await response.json();

        if (data.status === 'ok') {
          const fetchedVideos: YouTubeVideo[] = data.items.map((item: any) => ({
            id: item.guid.split(':')[2],
            title: item.title,
            thumbnail: item.thumbnail,
            url: item.link,
            published: new Date(item.pubDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
          }));
          setVideos(fetchedVideos);
        } else {
          throw new Error('Failed to fetch YouTube feed');
        }
      } catch (err) {
        setError('Could not sync with YouTube. Please visit our channel directly.');
        setVideos([
          { id: '1', title: 'Cinematic Wedding Legacy', thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200', url: BRAND.youtube, published: 'Recent' },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLatestVideos();
  }, []);

  return (
    <div className="pt-24 md:pt-48 min-h-screen bg-obsidian pb-32 w-full overflow-hidden">
      <section className="px-6 mb-20 md:mb-32 text-center max-w-5xl mx-auto">
        <span className="text-gold font-cinzel text-[10px] tracking-[1em] uppercase mb-8 block opacity-50">Motion Portfolios</span>
        <h2 className="font-cinzel text-4xl md:text-[10rem] text-silver tracking-tighter leading-none mb-12 uppercase">The Films</h2>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-16 px-4">
           <a 
            href={BRAND.youtube} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full md:w-auto min-h-[56px] flex items-center justify-center gap-4 bg-red-600/5 border border-red-600/20 px-10 py-4 text-red-500 font-cinzel text-[10px] tracking-[0.4em] uppercase hover:bg-red-600 hover:text-white transition-all duration-700 shadow-xl"
           >
             <Youtube size={18} /> Official Channel
           </a>
           <div className="hidden md:block w-12 h-[1px] bg-gold/20" />
           <p className="text-platinum/40 text-[9px] tracking-[0.3em] uppercase max-w-[200px] md:text-left leading-relaxed text-center">
             Syncing live with our latest cinematic releases
           </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-20 max-w-7xl">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-6">
            <Loader2 className="text-gold animate-spin" size={32} />
            <span className="text-gold/30 font-cinzel text-[10px] tracking-[0.5em] uppercase">Fetching Latest Works...</span>
          </div>
        ) : error && videos.length === 0 ? (
           <div className="text-center py-20 px-6">
              <p className="text-platinum/40 font-cinzel text-xs tracking-widest uppercase mb-8">{error}</p>
              <a href={BRAND.youtube} className="text-gold underline uppercase text-[10px] tracking-widest min-h-[44px] flex items-center justify-center">Open YouTube</a>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 md:gap-20">
            {videos.map((film) => (
              <div 
                key={film.id} 
                onClick={() => setSelectedVideo(film.url)}
                className="group relative flex flex-col cursor-pointer w-full"
              >
                <div className="relative aspect-video bg-charcoal overflow-hidden border border-white/5 shadow-2xl">
                  <img 
                    src={film.thumbnail} 
                    alt={film.title}
                    className="w-full h-full object-cover opacity-60 transition-all duration-[1s] md:group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-gold/40 flex items-center justify-center text-gold bg-obsidian/40 backdrop-blur-md transition-all duration-700 md:group-hover:bg-gold md:group-hover:text-obsidian md:group-hover:scale-110">
                      <Play size={24} fill="currentColor" className="ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-gold font-cinzel text-[8px] tracking-[0.3em] uppercase">{film.published}</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-row justify-between items-start gap-4 px-2">
                  <div className="flex-grow">
                    <h3 className="font-cinzel text-lg md:text-xl text-silver tracking-[0.1em] uppercase mb-2 group-hover:text-gold transition-colors duration-500 leading-snug">
                      {film.title}
                    </h3>
                  </div>
                  <div className="flex-shrink-0 flex items-center gap-3 text-gold/40 mt-1">
                    <ArrowRight size={18} className="md:group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-40 border-t border-white/5 pt-20 flex flex-col items-center w-full px-4">
           <div className="text-center max-w-2xl">
              <h4 className="font-cinzel text-silver text-2xl tracking-[0.2em] uppercase mb-8">Direct Channel Feed</h4>
              <p className="text-platinum/40 text-[11px] tracking-[0.2em] leading-relaxed uppercase mb-12 font-light">
                Every frame tells a story. Follow us on YouTube for full-length 4K cinematic wedding features.
              </p>
              <a 
                href={BRAND.youtube} 
                target="_blank"
                className="inline-flex items-center justify-center gap-4 text-gold font-cinzel text-[10px] tracking-[0.5em] uppercase border-b border-gold/20 pb-2 hover:border-gold transition-all min-h-[44px]"
              >
                Go to YouTube <ExternalLink size={14} />
              </a>
           </div>
        </div>
      </div>
      
      <VideoModal 
        isOpen={!!selectedVideo} 
        onClose={() => setSelectedVideo(null)} 
        videoUrl={selectedVideo || ''} 
      />
    </div>
  );
};

export default Films;
