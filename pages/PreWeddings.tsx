
import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GALLERY_DATABASE } from '../constants.tsx';
import { Camera, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';

const PreWeddings: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.prewed-card', {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-24 md:pt-40 min-h-screen bg-obsidian pb-32">
      {/* Editorial Header */}
      <section className="px-6 md:px-20 mb-20 md:mb-32 text-center max-w-5xl mx-auto">
        <span className="text-gold font-cinzel text-[8px] md:text-[10px] tracking-[1em] uppercase mb-6 block opacity-50 leading-none">The Prelude</span>
        <h2 className="font-cinzel text-4xl md:text-[8rem] text-silver tracking-tighter leading-none mb-10 uppercase">Pre-Weddings</h2>
        <div className="w-12 h-[1px] bg-gold/20 mx-auto mb-10" />
        <p className="text-platinum/40 text-[9px] md:text-[11px] tracking-[0.4em] uppercase leading-loose font-manrope font-light max-w-xl mx-auto">
          Capturing the chemistry and connection before the main event. A curated selection of intimate motion and stills.
        </p>
      </section>

      {/* Editorial Grid */}
      <div className="container mx-auto px-4 md:px-10 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 lg:gap-24">
          {GALLERY_DATABASE.preWeddings.map((album) => (
            <Link 
              key={album.id} 
              to={`/pre-weddings/${album.id}`} 
              className="prewed-card group block relative"
            >
              {/* Cover Experience */}
              <div className="relative aspect-[4/5] bg-charcoal overflow-hidden shadow-2xl border border-white/5">
                <img 
                  src={album.coverImage} 
                  alt={album.clientName} 
                  className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-110 group-hover:opacity-60 opacity-80"
                />
                
                {/* Hover UI Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <div className="w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center backdrop-blur-md">
                    <Camera size={20} className="text-gold" />
                  </div>
                </div>

                {/* Bottom Gradient for info visibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
              </div>

              {/* Info Section */}
              <div className="mt-8 px-2 flex flex-col items-center md:items-start text-center md:text-left">
                <h3 className="font-cinzel text-2xl md:text-3xl text-silver tracking-widest uppercase mb-4 transition-colors group-hover:text-gold leading-tight">
                  {album.clientName}
                </h3>
                
                <div className="flex items-center gap-4 text-platinum/30 group-hover:text-gold/60 transition-colors w-full">
                  <span className="text-[9px] tracking-[0.5em] uppercase whitespace-nowrap">View Collection</span>
                  <div className="h-[1px] flex-grow bg-white/5 group-hover:bg-gold/20 transition-all" />
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <section className="mt-40 text-center">
         <div className="w-20 h-[1px] bg-gold/10 mx-auto mb-12" />
         <h4 className="font-cinzel text-silver text-xl tracking-[0.4em] uppercase mb-8">Plan your prelude</h4>
         <Link to="/contact" className="text-gold font-cinzel text-[10px] tracking-[0.6em] border-b border-gold/20 pb-2 hover:border-gold transition-all uppercase">Start a conversation &rarr;</Link>
      </section>
    </div>
  );
};

export default PreWeddings;
