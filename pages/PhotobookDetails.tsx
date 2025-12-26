
import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { GALLERY_DATABASE } from '../constants.tsx';
import { ArrowLeft, ArrowDown, BookOpen } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PhotobookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const album = GALLERY_DATABASE.photobooks.find(a => a.id === id);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (album) {
      const ctx = gsap.context(() => {
        gsap.utils.toArray('.album-spread').forEach((spread: any) => {
          gsap.from(spread, {
            opacity: 0,
            y: 50,
            duration: 1.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: spread,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          });
        });
      }, containerRef);
      return () => ctx.revert();
    }
  }, [album]);

  if (!album) return null;

  return (
    <div className="min-h-screen bg-[#FDFDFD] selection:bg-gold/10" ref={containerRef}>
      {/* Cinematic Intro Header */}
      <section className="h-[100svh] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden bg-obsidian">
        <div className="absolute inset-0 z-0">
          <img 
            src={album.coverImage} 
            className="w-full h-full object-cover opacity-30 grayscale-[0.3]" 
            alt="cover" 
          />
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <Link to="/photobooks" className="flex items-center gap-4 text-platinum/40 hover:text-gold transition-all uppercase text-[9px] tracking-[0.5em] mb-12 group">
            <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform" /> Back to Library
          </Link>
          
          <span className="text-gold font-cinzel text-xs tracking-[1em] uppercase mb-8 opacity-60">A Story By AK Brothers</span>
          <h1 className="font-cinzel text-4xl md:text-9xl text-silver tracking-tighter uppercase mb-10 leading-none">
            {album.clientName}
          </h1>
          <div className="w-16 h-[1px] bg-gold/40 mb-10" />
          <p className="text-platinum/50 text-[10px] md:text-xs tracking-[0.4em] uppercase font-manrope max-w-lg leading-loose">
            {album.location} &bull; {album.date}
          </p>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40 animate-bounce">
          <span className="text-[9px] tracking-[1em] text-gold uppercase">Begin Tale</span>
          <ArrowDown size={14} className="text-gold" />
        </div>
      </section>

      {/* Luxury Inside Pages Experience */}
      <section className="py-24 md:py-60">
        <div className="max-w-7xl mx-auto px-4 md:px-10 space-y-40 md:space-y-72">
          {album.spreads.map((spread, index) => (
            <div key={index} className="album-spread w-full flex flex-col items-center">
              
              {/* Layout: FULL WIDTH (Bleeding edge or centered large) */}
              {spread.type === 'FULL' && (
                <div className="w-full h-auto aspect-[16/10] md:aspect-[21/9] bg-gray-50 overflow-hidden shadow-sm border-[10px] md:border-[20px] border-white ring-1 ring-black/5">
                  <img src={spread.images[0]} className="w-full h-full object-cover" loading="lazy" />
                </div>
              )}

              {/* Layout: CLASSIC (Single centered with large margins) */}
              {spread.type === 'CLASSIC' && (
                <div className="w-full max-w-4xl aspect-[4/5] md:aspect-[1/1] bg-gray-50 overflow-hidden shadow-sm border-[15px] md:border-[40px] border-white ring-1 ring-black/5">
                  <img src={spread.images[0]} className="w-full h-full object-cover" loading="lazy" />
                </div>
              )}

              {/* Layout: DUAL SPREAD (Side by side portrait) */}
              {spread.type === 'SPREAD' && (
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20">
                  <div className="aspect-[4/5] bg-gray-50 border-[10px] md:border-[25px] border-white shadow-sm ring-1 ring-black/5">
                    <img src={spread.images[0]} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="aspect-[4/5] bg-gray-50 border-[10px] md:border-[25px] border-white shadow-sm ring-1 ring-black/5 mt-0 md:mt-32">
                    <img src={spread.images[1]} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                </div>
              )}

              {/* Layout: MOSAIC (Luxury cluster) */}
              {spread.type === 'MOSAIC' && (
                <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
                  <div className="md:col-span-8 aspect-[16/10] bg-gray-50 border-[10px] md:border-[20px] border-white shadow-sm ring-1 ring-black/5">
                    <img src={spread.images[0]} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="md:col-span-4 grid grid-rows-2 gap-6 md:gap-10">
                    <div className="aspect-square bg-gray-50 border-[10px] md:border-[15px] border-white shadow-sm ring-1 ring-black/5">
                      <img src={spread.images[1]} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className="aspect-square bg-gray-50 border-[10px] md:border-[15px] border-white shadow-sm ring-1 ring-black/5">
                      <img src={spread.images[2]} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  </div>
                </div>
              )}

              {/* Layout: VERTICAL FOCUS */}
              {spread.type === 'VERTICAL_FOCUS' && (
                <div className="w-full max-w-2xl aspect-[2/3] bg-gray-50 border-[15px] md:border-[40px] border-white shadow-sm ring-1 ring-black/5">
                  <img src={spread.images[0]} className="w-full h-full object-cover" loading="lazy" />
                </div>
              )}

              {/* Spread Caption / Storytelling */}
              {spread.caption && (
                <div className="mt-12 md:mt-24 text-center max-w-xl">
                  <p className="font-cinzel text-[#222] text-[10px] md:text-xs tracking-[0.8em] uppercase leading-relaxed opacity-60">
                    {spread.caption}
                  </p>
                  <div className="w-8 h-[1px] bg-gold/30 mx-auto mt-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Premium Closure */}
      <section className="py-40 md:py-60 bg-white border-t border-black/5 text-center px-6">
        <div className="max-w-2xl mx-auto">
          <BookOpen className="text-gold/20 mx-auto mb-12" size={32} />
          <h3 className="font-cinzel text-obsidian text-3xl md:text-4xl tracking-[0.4em] uppercase mb-16">End of the chapter</h3>
          <Link 
            to="/photobooks" 
            className="inline-block border border-obsidian/10 px-16 py-6 text-obsidian font-cinzel text-[10px] tracking-[0.6em] uppercase hover:bg-obsidian hover:text-white transition-all duration-700"
          >
            Close Volume
          </Link>
        </div>
      </section>
      
      {/* Aesthetic Site Footer Integration */}
      <div className="bg-obsidian w-full h-20" />
    </div>
  );
};

export default PhotobookDetails;
