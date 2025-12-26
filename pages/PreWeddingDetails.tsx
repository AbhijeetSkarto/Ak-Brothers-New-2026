
import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { GALLERY_DATABASE } from '../constants.tsx';
import { ArrowLeft, Camera, X, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';

const PreWeddingDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const album = GALLERY_DATABASE.preWeddings.find(a => a.id === id);
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (album) {
      const ctx = gsap.context(() => {
        gsap.from('.gallery-img', {
          opacity: 0,
          y: 30,
          duration: 1,
          stagger: 0.1,
          ease: 'power2.out'
        });
      }, containerRef);
      return () => ctx.revert();
    }
  }, [album]);

  if (!album) {
    return (
      <div className="pt-40 min-h-screen bg-obsidian flex flex-col items-center justify-center text-center px-6">
        <h2 className="font-cinzel text-3xl text-silver mb-8 uppercase tracking-widest">Collection Not Found</h2>
        <Link to="/pre-weddings" className="text-gold font-cinzel text-xs tracking-[0.5em] uppercase border-b border-gold/40 pb-2">Back to Collections</Link>
      </div>
    );
  }

  const handleNext = () => {
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((selectedImageIdx + 1) % album.images.length);
    }
  };

  const handlePrev = () => {
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((selectedImageIdx - 1 + album.images.length) % album.images.length);
    }
  };

  return (
    <div ref={containerRef} className="bg-obsidian min-h-screen selection:bg-gold/10">
      {/* Immersive Header */}
      <section className="relative h-[60vh] md:h-[80vh] flex flex-col items-center justify-center text-center overflow-hidden">
         <div className="absolute inset-0 bg-cover bg-center opacity-30 grayscale-[0.3]" style={{ backgroundImage: `url(${album.coverImage})` }} />
         <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />
         
         <div className="relative z-10 px-6 max-w-4xl">
            <Link to="/pre-weddings" className="flex items-center justify-center gap-3 text-platinum/40 hover:text-gold transition-colors mb-12 group uppercase text-[9px] tracking-[0.6em]">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Collections
            </Link>
            
            <span className="text-gold font-cinzel text-[10px] tracking-[1em] uppercase mb-8 block opacity-60">Visual Chapter</span>
            <h1 className="font-cinzel text-4xl md:text-8xl text-silver tracking-tighter leading-none uppercase mb-10">{album.clientName}</h1>
            <p className="text-platinum/50 text-[10px] md:text-xs tracking-[0.3em] uppercase max-w-lg mx-auto leading-loose font-manrope font-light">
              {album.description}
            </p>
         </div>
      </section>

      {/* Luxury Gallery Grid */}
      <div className="container mx-auto px-4 md:px-10 lg:px-24 pb-40 -mt-20 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {album.images.map((img, i) => (
            <div 
              key={i} 
              onClick={() => setSelectedImageIdx(i)}
              className="gallery-img group aspect-[4/5] bg-charcoal overflow-hidden border border-white/5 relative cursor-pointer shadow-2xl"
            >
              <img 
                src={img} 
                alt={`${album.clientName} Still ${i + 1}`} 
                className="w-full h-full object-cover transition-all duration-[1.5s] group-hover:scale-110"
                loading="lazy"
              />
              
              {/* Refined Overlays */}
              <div className="absolute inset-0 bg-obsidian/20 opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-center justify-center">
                 <div className="p-4 rounded-full border border-white/20 backdrop-blur-sm transform scale-90 group-hover:scale-100 transition-transform duration-700">
                    <Maximize2 size={20} className="text-white/80" />
                 </div>
              </div>
              
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                 <span className="text-gold font-cinzel text-[8px] tracking-[0.5em] uppercase">Frame {String(i + 1).padStart(2, '0')}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Quote */}
        <div className="mt-40 text-center max-w-2xl mx-auto border-t border-white/5 pt-20">
           <Camera size={24} className="text-gold/20 mx-auto mb-10" />
           <p className="text-silver/40 font-cinzel text-xs tracking-[0.8em] uppercase leading-loose italic">
             Every portrait is a story told in silence.
           </p>
        </div>
      </div>

      {/* Premium Lightbox Modal */}
      {selectedImageIdx !== null && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 bg-obsidian/98 backdrop-blur-3xl animate-in fade-in duration-500">
          <button 
            onClick={() => setSelectedImageIdx(null)}
            className="absolute top-6 right-6 md:top-12 md:right-12 text-gold hover:text-white transition-colors p-3"
          >
            <X size={32} strokeWidth={1.5} />
          </button>

          {/* Navigation */}
          <button 
            onClick={handlePrev}
            className="absolute left-4 md:left-12 text-gold/40 hover:text-gold transition-colors p-4"
          >
            <ChevronLeft size={48} strokeWidth={1} />
          </button>
          
          <button 
            onClick={handleNext}
            className="absolute right-4 md:right-12 text-gold/40 hover:text-gold transition-colors p-4"
          >
            <ChevronRight size={48} strokeWidth={1} />
          </button>

          {/* Image Container */}
          <div className="w-full h-full flex flex-col items-center justify-center gap-10">
            <div className="relative max-w-5xl max-h-[80vh] overflow-hidden shadow-2xl border border-white/10 group">
              <img 
                src={album.images[selectedImageIdx]} 
                alt="Selected Gallery Still" 
                className="w-full h-full object-contain animate-in zoom-in-95 duration-700"
              />
            </div>
            
            <div className="flex flex-col items-center gap-4 text-center">
               <span className="text-gold font-cinzel text-[10px] tracking-[1em] uppercase block opacity-80">{album.clientName}</span>
               <p className="text-silver/30 text-[9px] tracking-[0.5em] uppercase">Image {selectedImageIdx + 1} of {album.images.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PreWeddingDetails;
