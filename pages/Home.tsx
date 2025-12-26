
import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND, GALLERY_DATABASE } from '../constants.tsx';
import InstagramGrid, { MediaItem } from '../components/InstagramGrid.tsx';
import { Camera, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const FEATURED: MediaItem[] = GALLERY_DATABASE.stories.slice(0, 3).map((story) => ({
    id: story.id,
    type: 'image',
    thumbnail: story.image,
    likes: `${(4 + Math.random() * 5).toFixed(1)}k`,
    comments: Math.floor(Math.random() * 200 + 50).toString(),
    caption: `AK Brothers Photography | ${story.clientName}`
  }));

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-sub', { opacity: 0, y: 15, duration: 1, delay: 0.2, ease: 'power3.out' });
      gsap.from('.hero-letter', { opacity: 0, y: 30, rotateX: -90, stagger: 0.02, duration: 1, ease: 'expo.out', delay: 0.4 });
      gsap.from('.hero-btns', { opacity: 0, y: 15, duration: 1, delay: 1.2, ease: 'power3.out' });
      gsap.utils.toArray('.reveal').forEach((el: any) => {
        gsap.from(el, {
          opacity: 0,
          y: 20,
          duration: 1,
          scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none none' }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const renderLetters = (text: string, customClass: string = "") => {
    return text.split("").map((char, i) => (
      <span key={i} className={`hero-letter inline-block ${customClass}`}>
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <div ref={containerRef} className="bg-obsidian w-full overflow-hidden">
      {/* Hero Section - Full Viewport with Mobile Considerations */}
      <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden w-full">
        <div className="absolute inset-0 bg-cover bg-center opacity-40 grayscale-[0.3]" style={{ backgroundImage: `url(${BRAND.heroBg})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
        
        <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-7xl mx-auto">
          <div className="overflow-hidden mb-6 md:mb-8">
            <span className="hero-sub text-gold font-cinzel text-[9px] md:text-[10px] tracking-[0.8em] md:tracking-[1.2em] uppercase block leading-none">Cinematic Legacies</span>
          </div>
          
          <h1 className="font-cinzel text-3xl sm:text-5xl md:text-8xl text-white mb-12 md:mb-16 tracking-tighter leading-[1.1] md:leading-none w-full">
            <div className="flex flex-col md:flex-row md:flex-wrap items-center justify-center gap-y-2 md:gap-y-1 overflow-hidden">
              <div className="flex flex-wrap justify-center">{renderLetters("AK BROTHERS")}</div>
              <div className="flex flex-wrap justify-center text-gold italic md:ml-6">{renderLetters("PHOTOGRAPHY")}</div>
            </div>
          </h1>

          <div className="hero-btns flex flex-col sm:flex-row gap-4 justify-center items-center px-6">
            <Link to="/stories" className="w-full sm:w-auto min-h-[44px] flex items-center justify-center border border-gold/40 px-10 py-4 text-gold font-cinzel text-[10px] tracking-[0.3em] uppercase hover:bg-gold hover:text-obsidian transition-all duration-500 text-center whitespace-nowrap">View Stories</Link>
            <Link to="/contact" className="w-full sm:w-auto min-h-[44px] flex items-center justify-center bg-gold px-12 py-4 text-obsidian font-cinzel text-[10px] tracking-[0.3em] uppercase hover:bg-white transition-all duration-500 text-center whitespace-nowrap shadow-xl">Inquiry</Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30">
          <div className="w-[1px] h-10 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-40 px-6 reveal text-center w-full">
        <div className="max-w-3xl mx-auto">
           <Star className="text-gold/20 mx-auto mb-8" size={24} />
           <h2 className="font-cinzel text-2xl md:text-5xl text-silver mb-8 leading-[1.4] tracking-tight">Capturing moments that <span className="text-gold italic">echo</span> through generations.</h2>
           <p className="text-platinum/50 text-[10px] md:text-xs tracking-[0.2em] leading-loose uppercase max-w-xl mx-auto font-light">Bhopal's premier wedding photography office. specializing in high-contrast luxury storytelling.</p>
        </div>
      </section>

      <div className="reveal w-full">
        <InstagramGrid items={FEATURED} title="The Gallery" subtitle="Curated Highlights" />
      </div>

      {/* CTA Section */}
      <section className="py-32 md:py-56 text-center relative overflow-hidden reveal w-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative z-10 px-6">
          <h2 className="font-cinzel text-3xl md:text-7xl text-white mb-10 md:mb-16 tracking-tighter uppercase leading-tight">Your Legacy Starts Here</h2>
          <Link to="/contact" className="inline-block bg-gold px-12 py-5 text-obsidian font-cinzel text-[10px] md:text-[11px] tracking-[0.4em] uppercase hover:bg-white transition-all duration-500 shadow-2xl min-h-[44px]">Book Consultation</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
