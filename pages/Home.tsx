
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
      // Subtitle Reveal
      gsap.from('.hero-sub', { 
        opacity: 0, 
        y: 15, 
        duration: 1.4, 
        delay: 0.4, 
        ease: 'power3.out' 
      });

      // Refined Hero Letters
      gsap.from('.hero-letter', { 
        opacity: 0, 
        y: 60, 
        stagger: 0.04, 
        duration: 2.2, 
        ease: 'power4.out', 
        delay: 0.6 
      });

      // Buttons entrance
      gsap.from('.hero-btns', { 
        opacity: 0, 
        y: 20, 
        duration: 1.5, 
        delay: 2, 
        ease: 'power3.out' 
      });

      // Scroll reveal logic
      gsap.utils.toArray('.reveal').forEach((el: any) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 1.4,
          scrollTrigger: { 
            trigger: el, 
            start: 'top 92%', 
            toggleActions: 'play none none none' 
          }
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
      {/* Hero Section - Video Background */}
      <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden w-full">
        <div className="absolute inset-0 bg-obsidian">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={BRAND.heroBg}
            className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale-[0.2] scale-105"
          >
            <source 
              src="https://assets.mixkit.co/videos/preview/mixkit-groom-and-bride-slowly-walking-42549-large.mp4" 
              type="video/mp4" 
            />
          </video>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
        
        <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-[95vw] mx-auto">
          <div className="overflow-hidden mb-6 md:mb-10">
            <span className="hero-sub text-gold font-cinzel text-[11px] md:text-[13px] tracking-[1em] md:tracking-[1.5em] font-bold uppercase block leading-none">Cinematic Legacies</span>
          </div>
          
          <h1 className="font-cinzel text-[clamp(1.2rem,5.5vw,6rem)] text-white mb-16 md:mb-20 tracking-tighter font-bold leading-none w-full drop-shadow-2xl whitespace-nowrap">
            <div className="flex flex-row items-center justify-center overflow-hidden">
              <div className="flex">{renderLetters("AK BROTHERS")}</div>
              <div className="flex text-gold italic ml-[0.3em]">{renderLetters("PHOTOGRAPHY")}</div>
            </div>
          </h1>

          <div className="hero-btns flex flex-col sm:flex-row gap-6 justify-center items-center px-6">
            <Link to="/stories" className="w-full sm:w-auto min-h-[56px] flex items-center justify-center border-2 border-gold/60 px-12 py-5 text-gold font-cinzel text-[12px] tracking-[0.3em] font-bold uppercase hover:bg-gold hover:text-obsidian transition-all duration-500 text-center whitespace-nowrap">View Stories</Link>
            <Link to="/contact" className="w-full sm:w-auto min-h-[56px] flex items-center justify-center bg-gold px-14 py-5 text-obsidian font-cinzel text-[12px] tracking-[0.3em] font-bold uppercase hover:bg-white transition-all duration-500 text-center whitespace-nowrap shadow-2xl">Inquiry</Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
          <div className="w-[1px] h-14 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-28 md:py-48 px-6 reveal text-center w-full bg-[#fdfcfb]">
        <div className="max-w-4xl mx-auto">
           <Star className="text-gold/40 mx-auto mb-10" size={32} />
           <h2 className="font-cinzel text-3xl md:text-6xl text-obsidian mb-12 leading-[1.3] tracking-tight font-bold">Capturing moments that <span className="text-gold italic">echo</span> through generations.</h2>
           <p className="text-platinum text-sm md:text-lg tracking-[0.1em] leading-loose uppercase max-w-2xl mx-auto font-bold opacity-80">Bhopal's premier wedding photography office. specializing in high-contrast luxury storytelling.</p>
        </div>
      </section>

      <div className="reveal w-full">
        <InstagramGrid items={FEATURED} title="The Gallery" subtitle="Curated Highlights" />
      </div>

      {/* CTA Section */}
      <section className="py-36 md:py-64 text-center relative overflow-hidden reveal w-full bg-obsidian">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative z-10 px-6">
          <h2 className="font-cinzel text-4xl md:text-8xl text-white mb-14 md:mb-20 tracking-tighter uppercase font-bold leading-tight">Your Legacy Starts Here</h2>
          <Link to="/contact" className="inline-block bg-gold px-16 py-6 text-obsidian font-cinzel text-[12px] md:text-[14px] tracking-[0.4em] font-bold uppercase hover:bg-white transition-all duration-500 shadow-2xl min-h-[56px]">Book Consultation</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
