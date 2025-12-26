
import React from 'react';
import { GALLERY_DATABASE } from '../constants.tsx';

const Stories: React.FC = () => {
  return (
    <div className="pt-24 md:pt-48 min-h-screen bg-obsidian pb-24 md:pb-40 w-full overflow-hidden">
      {/* Page Header */}
      <section className="px-6 mb-16 md:mb-24 text-center w-full max-w-4xl mx-auto">
        <span className="text-gold font-cinzel text-[9px] md:text-[10px] tracking-[0.8em] md:tracking-[1.2em] uppercase mb-6 block opacity-60 leading-none">Narratives</span>
        <h2 className="font-cinzel text-4xl md:text-8xl text-silver tracking-tighter leading-none mb-10 uppercase">The Stories</h2>
        <div className="w-16 h-[1px] bg-gold/20 mx-auto" />
      </section>

      {/* Stories Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-24 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-24 md:gap-y-40 gap-x-12 lg:gap-x-20 w-full">
          {GALLERY_DATABASE.stories.map((story) => (
            <div key={story.id} className="group flex flex-col items-center w-full">
              {/* Image Container */}
              <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-charcoal border border-white/5 mb-10 md:mb-12 shadow-2xl">
                <img 
                  src={story.image} 
                  alt={story.clientName} 
                  className="w-full h-full object-cover transition-all duration-[2s] md:group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Text Block */}
              <div className="text-center w-full max-w-lg px-4 flex flex-col items-center">
                <h3 className="font-cinzel text-2xl md:text-3xl text-silver tracking-[0.2em] uppercase mb-3 group-hover:text-gold transition-colors duration-500 leading-tight">
                  {story.clientName}
                </h3>
                
                {story.location && (
                  <p className="font-manrope text-[10px] md:text-[11px] text-platinum/50 tracking-[0.2em] mb-6 md:mb-8 uppercase font-light">
                    {story.location}
                  </p>
                )}
                
                <p className="text-platinum/60 text-sm md:text-base font-light leading-relaxed tracking-wide mb-10 font-manrope">
                  {story.description}
                </p>

                <button className="flex items-center gap-4 font-manrope text-[10px] tracking-[0.3em] text-silver border-b border-white/10 pb-2 hover:border-gold hover:text-gold transition-all duration-300 uppercase min-h-[44px]">
                  Explore Tale <span className="text-lg leading-none">&rarr;</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stories;
