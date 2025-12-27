
import React, { useLayoutEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { GALLERY_DATABASE } from '../constants.tsx';
import { ArrowLeft, Camera, Sparkles } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PreWeddingDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const album = GALLERY_DATABASE.preWeddings.find(a => a.id === id);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (album) {
      const ctx = gsap.context(() => {
        gsap.utils.toArray('.reveal-image').forEach((img: any) => {
          gsap.from(img, {
            opacity: 0,
            y: 50,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: img,
              start: 'top 90%',
              toggleActions: 'play none none none'
            }
          });
        });
      }, containerRef);
      return () => ctx.revert();
    }
  }, [album]);

  if (!album) {
    return (
      <div className="pt-40 min-h-screen bg-[#fdfcfb] flex flex-col items-center justify-center text-center px-6">
        <h2 className="font-cinzel text-2xl text-obsidian mb-8 uppercase tracking-widest">Collection Not Found</h2>
        <Link to="/pre-weddings" className="text-gold font-cinzel text-xs tracking-widest uppercase border-b border-gold/40 pb-2">Back to Collections</Link>
      </div>
    );
  }

  return (
    <div className="bg-[#fdfcfb] min-h-screen pb-40 selection:bg-gold/10" ref={containerRef}>
      {/* Editorial Header */}
      <header className="pt-40 md:pt-56 pb-24 px-6 max-w-5xl mx-auto text-center">
        <Link to="/pre-weddings" className="inline-flex items-center gap-3 text-platinum/60 hover:text-gold transition-all uppercase text-[9px] tracking-[0.5em] mb-16 group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Library
        </Link>
        <div className="flex flex-col items-center">
          <Sparkles className="text-gold/20 mb-8" size={24} />
          <span className="font-cinzel text-gold text-[10px] tracking-[1em] uppercase mb-6 block opacity-80">Collection</span>
          <h1 className="font-cinzel text-5xl md:text-8xl text-obsidian tracking-tighter uppercase mb-12 leading-none">
            {album.clientName}
          </h1>
          <div className="w-12 h-[1px] bg-gold/20 mb-12" />
          <p className="font-manrope text-sm md:text-lg tracking-[0.2em] uppercase text-platinum/60 font-light max-w-xl mx-auto leading-relaxed italic">
            {album.description}
          </p>
        </div>
      </header>

      {/* Editorial Magazine Grid */}
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-20">
          {album.images.map((img, i) => {
            // Create an editorial rhythm: some full width, some half, some offset
            const isFullWidth = i % 5 === 0;
            const isOffset = i % 3 === 0 && !isFullWidth;
            
            return (
              <div 
                key={i} 
                className={`reveal-image bg-black/5 overflow-hidden shadow-2xl shadow-black/[0.03] ${
                  isFullWidth ? 'md:col-span-12 aspect-[21/9]' : 
                  isOffset ? 'md:col-span-5 md:mt-24 aspect-[4/5]' : 
                  'md:col-span-7 aspect-[4/5]'
                }`}
              >
                <img 
                  src={img} 
                  alt={`${album.clientName} frame ${i + 1}`} 
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                />
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Visual Narrative Break */}
      <section className="mt-40 md:mt-64 mb-32 text-center px-6">
        <div className="max-w-2xl mx-auto py-24 border-t border-black/5">
          <Camera className="text-gold/20 mx-auto mb-10" size={32} />
          <h3 className="font-cinzel text-obsidian text-3xl md:text-5xl tracking-tight uppercase mb-12 leading-snug">Every chapter deserves to be documented.</h3>
          <Link to="/contact" className="inline-block bg-gold text-white px-14 py-6 font-cinzel text-[10px] tracking-[0.6em] uppercase hover:bg-obsidian transition-all duration-700 shadow-2xl shadow-gold/20">
            Book Your Session
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PreWeddingDetails;
