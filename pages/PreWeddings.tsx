
import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GALLERY_DATABASE } from '../constants.tsx';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PreWeddings: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.prewed-card', {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="pt-32 md:pt-48 min-h-screen bg-[#fdfcfb] pb-32 selection:bg-gold/10" ref={containerRef}>
      <header className="px-6 mb-20 md:mb-32 text-center max-w-4xl mx-auto">
        <span className="text-gold font-cinzel text-[10px] tracking-[0.8em] uppercase block mb-6 opacity-80">The Collection</span>
        <h1 className="font-cinzel text-4xl md:text-7xl text-obsidian tracking-tighter uppercase mb-8">Pre-Weddings</h1>
        <div className="w-16 h-[1px] bg-gold/30 mx-auto mb-10" />
        <p className="font-manrope text-[10px] md:text-xs tracking-[0.4em] uppercase text-platinum/60 max-w-md mx-auto leading-loose">
          Artistic vignettes captured in the quiet moments before the grand union.
        </p>
      </header>

      <div className="container mx-auto px-6 lg:px-12 max-w-[1600px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24 md:gap-y-32">
          {GALLERY_DATABASE.preWeddings.map((album) => (
            <Link 
              key={album.id} 
              to={`/pre-weddings/${album.id}`} 
              className="prewed-card group flex flex-col no-underline"
            >
              <div className="w-full aspect-[4/5] bg-[#ece8df] overflow-hidden mb-10 relative shadow-2xl shadow-black/5">
                <img 
                  src={album.coverImage} 
                  alt={album.clientName} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-[1.5s] ease-out group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-700" />
              </div>

              <div className="text-center">
                <h3 className="font-cinzel text-xl md:text-2xl text-obsidian tracking-[0.2em] uppercase mb-3 transition-colors duration-500 group-hover:text-gold">
                  {album.clientName}
                </h3>
                <div className="flex items-center justify-center gap-4">
                  <div className="h-[1px] w-4 bg-gold/30" />
                  <p className="font-manrope text-[9px] tracking-[0.4em] uppercase text-platinum/80 font-light">
                    {album.description}
                  </p>
                  <div className="h-[1px] w-4 bg-gold/30" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PreWeddings;
