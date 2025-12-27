
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GALLERY_DATABASE } from '../constants.tsx';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Photobooks: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Select all images within photobook containers
      const images = gsap.utils.toArray<HTMLImageElement>('.parallax-img');
      
      images.forEach((img) => {
        gsap.fromTo(img, 
          { y: '-10%' }, // Start position (slightly up)
          { 
            y: '10%',    // End position (slightly down)
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement, // Trigger based on the square container
              start: 'top bottom',       // When the top of the container hits the bottom of the viewport
              end: 'bottom top',         // When the bottom of the container hits the top of the viewport
              scrub: true,               // Smoothly link animation to scroll
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="pt-24 md:pt-40 min-h-screen bg-[#f9f7f2] pb-32" ref={containerRef}>
      {/* Editorial Header */}
      <header className="px-6 mb-16 md:mb-24 text-center max-w-4xl mx-auto">
        <h1 className="font-cinzel text-4xl md:text-6xl text-obsidian tracking-tight uppercase mb-6">Photobooks</h1>
        <div className="w-12 h-[1px] bg-gold/30 mx-auto" />
      </header>

      {/* 4-Column Editorial Grid */}
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {GALLERY_DATABASE.photobooks.map((book) => (
            <Link 
              key={book.id} 
              to={`/photobooks/${book.id}`}
              className="group flex flex-col items-center text-center no-underline"
            >
              {/* Fixed Aspect Square Image with Parallax Containment */}
              <div className="w-full aspect-square bg-[#ece8df] overflow-hidden mb-6 relative">
                <img 
                  src={book.coverImage} 
                  alt={book.clientName} 
                  loading="lazy"
                  width="800"
                  height="800"
                  className="parallax-img w-full h-[120%] object-cover absolute top-0 left-0 will-change-transform group-hover:brightness-110 transition-[filter] duration-700"
                />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-cinzel text-lg md:text-xl text-obsidian tracking-wide uppercase leading-tight">
                  {book.clientName}
                </h3>
                <p className="font-manrope text-[10px] md:text-xs tracking-[0.3em] uppercase text-platinum/80 font-light">
                  {book.description} &bull; {book.location}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Photobooks;
