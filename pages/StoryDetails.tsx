
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { GALLERY_DATABASE } from '../constants.tsx';
import { ArrowLeft, ChevronDown, Camera } from 'lucide-react';

const StoryDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [story, setStory] = useState<any>(null);
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    // Attempt to find in both hardcoded and local storage
    const localStories = JSON.parse(localStorage.getItem('ak_brothers_local_stories') || '[]');
    const foundStory = GALLERY_DATABASE.stories.find(s => s.id === id) || localStories.find((s: any) => s.id === id);
    setStory(foundStory);
    window.scrollTo(0, 0);
  }, [id, showGallery]);

  if (!story) {
    return (
      <div className="pt-40 min-h-screen bg-[#f9f7f2] flex flex-col items-center justify-center text-center px-6">
        <h2 className="font-cinzel text-2xl text-obsidian mb-8 uppercase tracking-widest">Story Not Found</h2>
        <Link to="/stories" className="text-gold font-cinzel text-xs tracking-widest uppercase border-b border-gold/40 pb-2">Back to Stories</Link>
      </div>
    );
  }

  // Cinematic Intro Component
  if (!showGallery) {
    return (
      <div className="fixed inset-0 z-[1000] bg-obsidian overflow-hidden">
        <div className="absolute inset-0 scale-100 animate-[kenburns_20s_ease-in-out_infinite]">
          <img 
            src={story.image} 
            alt={story.clientName} 
            className="w-full h-full object-cover opacity-60 grayscale-[0.2]"
          />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" />
        
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <Link to="/stories" className="absolute top-12 left-12 flex items-center gap-3 text-white/40 hover:text-white transition-all uppercase text-[9px] tracking-[0.5em]">
            <ArrowLeft size={14} /> Exit
          </Link>
          
          <div className="animate-[fadeInUp_1.5s_ease-out]">
            <span className="text-gold font-cinzel text-xs tracking-[1em] uppercase mb-10 block opacity-80">Wedding / Photobook</span>
            <h1 className="font-cinzel text-5xl md:text-9xl text-white tracking-tighter uppercase mb-6 leading-none">
              {story.clientName}
            </h1>
            <p className="font-manrope text-[10px] md:text-xs tracking-[0.5em] text-white/60 uppercase mb-16">
              AK BROTHERS PHOTOGRAPHY &bull; {story.location}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => setShowGallery(true)}
                className="min-w-[240px] px-12 py-5 bg-white text-obsidian font-cinzel text-[10px] tracking-[0.5em] uppercase hover:bg-gold hover:text-white transition-all duration-700 shadow-2xl"
              >
                View Stories
              </button>
              <button 
                onClick={() => navigate('/contact')}
                className="min-w-[240px] px-12 py-5 border border-white/20 text-white font-cinzel text-[10px] tracking-[0.5em] uppercase hover:bg-white hover:text-obsidian transition-all duration-700"
              >
                Inquiry
              </button>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes kenburns {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    );
  }

  // Use uploaded images or fallback to generic portraits if empty
  const galleryImages = story.images && story.images.length > 0 
    ? story.images 
    : GALLERY_DATABASE.portraits;

  return (
    <div className="bg-[#f9f7f2] min-h-screen selection:bg-gold/10 pb-32">
      <nav className="fixed top-8 left-8 z-[50]">
        <button 
          onClick={() => setShowGallery(false)}
          className="flex items-center gap-3 text-obsidian/40 hover:text-obsidian transition-all uppercase text-[9px] tracking-[0.5em] bg-white/50 backdrop-blur px-6 py-3 rounded-full border border-black/5"
        >
          <ArrowLeft size={14} /> Back to Intro
        </button>
      </nav>

      <header className="pt-40 pb-20 px-6 max-w-5xl mx-auto text-center">
        <span className="font-cinzel text-gold text-[10px] tracking-[0.8em] uppercase mb-6 block">The Narrative</span>
        <h2 className="font-cinzel text-4xl md:text-7xl text-obsidian tracking-tighter uppercase mb-12">{story.clientName}</h2>
        <div className="w-12 h-[1px] bg-gold/20 mx-auto mb-16" />
        <p className="font-manrope text-lg md:text-3xl text-platinum leading-relaxed font-extralight italic max-w-4xl mx-auto">
          "{story.description}"
        </p>
      </header>

      <main className="container mx-auto px-6 max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
          
          {/* Main Hero Shot */}
          <div className="md:col-span-7 aspect-[3/4] overflow-hidden bg-obsidian/5 shadow-2xl">
            <img src={story.image} loading="lazy" className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" />
          </div>

          <div className="md:col-span-5 space-y-16 pt-12 md:pt-40">
            <div className="aspect-square overflow-hidden bg-obsidian/5 shadow-xl">
              <img src={galleryImages[1] || galleryImages[0]} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <p className="font-manrope text-[10px] tracking-[0.4em] uppercase text-platinum/50 px-4">
              CHASING LIGHT AT {story.location} &bull; SEC 01
            </p>
          </div>

          {/* Full Width Hero Spread */}
          {galleryImages[2] && (
            <div className="md:col-span-12 py-16">
              <div className="aspect-[21/9] overflow-hidden bg-obsidian/5 shadow-2xl">
                <img src={galleryImages[2]} loading="lazy" className="w-full h-full object-cover" />
              </div>
            </div>
          )}

          {/* Dynamic Editorial Grid for additional images */}
          {galleryImages.slice(3, 9).map((img: string, i: number) => {
            const spans = [4, 4, 4, 6, 6];
            const span = spans[i % spans.length];
            return (
              <div key={i} className={`md:col-span-${span} aspect-square overflow-hidden bg-obsidian/5 shadow-lg ${i % 2 === 0 ? 'md:mt-24' : ''}`}>
                <img src={img} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-[2s]" />
              </div>
            );
          })}
        </div>

        <section className="mt-48 mb-32 text-center max-w-3xl mx-auto py-24 border-t border-black/5">
          <Camera className="text-gold/20 mx-auto mb-12" size={32} />
          <h3 className="font-cinzel text-obsidian text-3xl md:text-5xl tracking-tight uppercase mb-16">The legacy is preserved.</h3>
          <Link to="/contact" className="inline-block bg-gold text-white px-16 py-6 font-cinzel text-[10px] tracking-[0.5em] uppercase hover:bg-obsidian transition-all duration-700 shadow-2xl">
            Inquire for your day
          </Link>
        </section>
      </main>
    </div>
  );
};

export default StoryDetails;
