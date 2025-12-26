
import React from 'react';
import { Link } from 'react-router-dom';
import { GALLERY_DATABASE } from '../constants.tsx';
import { BookOpen, MapPin, Calendar } from 'lucide-react';

const Photobooks: React.FC = () => {
  return (
    <div className="pt-24 md:pt-40 min-h-screen bg-obsidian">
      {/* Page Header */}
      <section className="px-6 mb-20 md:mb-32 text-center max-w-4xl mx-auto">
        <span className="text-gold font-cinzel text-[8px] md:text-[10px] tracking-[0.8em] md:tracking-[1.2em] uppercase mb-4 block opacity-60 leading-none">The Library</span>
        <h1 className="font-cinzel text-4xl md:text-[8rem] text-silver tracking-tighter leading-none mb-10 uppercase">Photobooks</h1>
        <div className="w-16 h-[1px] bg-gold/20 mx-auto mb-10" />
        <p className="text-platinum/40 text-[10px] md:text-[11px] tracking-[0.4em] uppercase leading-loose font-manrope font-light max-w-2xl mx-auto">
          Immersive digital chronicles of heritage and heart. Each volume is a handcrafted legacy of life's most poetic unions.
        </p>
      </section>

      {/* Photobook Listing */}
      <div className="container mx-auto px-4 md:px-10 lg:px-24 pb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-24 md:gap-y-40">
          {GALLERY_DATABASE.photobooks.map((book) => (
            <Link 
              key={book.id} 
              to={`/photobooks/${book.id}`}
              className="group block relative"
            >
              {/* Cover Experience */}
              <div className="relative aspect-[4/5] bg-charcoal overflow-hidden shadow-2xl transition-all duration-700">
                <img 
                  src={book.coverImage} 
                  alt={book.clientName} 
                  className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-105 group-hover:opacity-80 opacity-70 grayscale-[0.2]"
                  loading="lazy"
                />
                
                {/* Overlay Elements */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="w-20 h-20 rounded-full border border-gold/30 flex items-center justify-center backdrop-blur-md">
                    <BookOpen size={24} className="text-gold" />
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8 text-left">
                  <span className="text-gold font-cinzel text-[8px] tracking-[0.5em] uppercase mb-2 block opacity-80">Vol. I</span>
                  <h3 className="font-cinzel text-2xl md:text-4xl text-silver tracking-widest uppercase mb-4 group-hover:text-gold transition-colors duration-500">
                    {book.clientName}
                  </h3>
                  <div className="flex items-center gap-6 text-platinum/50 text-[9px] tracking-[0.3em] uppercase">
                    <div className="flex items-center gap-2"><MapPin size={10} className="text-gold/40" /> {book.location}</div>
                    <div className="flex items-center gap-2"><Calendar size={10} className="text-gold/40" /> {book.date}</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity">
                 <p className="text-[10px] tracking-[0.4em] uppercase text-platinum font-manrope">{book.description}</p>
                 <div className="text-gold text-lg">&rarr;</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Photobooks;
