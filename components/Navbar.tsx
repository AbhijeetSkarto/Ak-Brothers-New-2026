
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_SECTIONS } from '../constants.tsx';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${
          isScrolled 
            ? 'bg-[#f9f7f2]/95 backdrop-blur-md py-4 border-b border-obsidian/5 shadow-sm' 
            : 'bg-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="relative z-[120] flex items-center gap-4 group">
            <img 
              src={BRAND.logo} 
              alt={BRAND.name} 
              className={`transition-all duration-700 ease-in-out ${isScrolled ? 'h-10 md:h-12' : 'h-14 md:h-16'} group-hover:scale-105`}
            />
            <div className="hidden lg:block overflow-hidden">
              <span className={`font-cinzel text-[11px] tracking-[0.5em] font-bold uppercase transition-colors duration-500 ${isScrolled || isOpen ? 'text-obsidian' : 'text-silver'}`}>
                {BRAND.name}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            {NAV_SECTIONS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-cinzel text-[12px] tracking-[0.25em] uppercase transition-all duration-300 relative group py-2 font-bold ${
                  location.pathname === link.path ? 'text-gold' : 'text-obsidian/70 hover:text-obsidian'
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-gold scale-x-0 transition-transform duration-500 origin-left group-hover:scale-x-100 ${location.pathname === link.path ? 'scale-x-100' : ''}`} />
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="border border-obsidian/30 px-10 py-4 text-[11px] tracking-[0.3em] font-bold uppercase text-obsidian hover:bg-obsidian hover:text-white transition-all duration-500"
            >
              Office
            </Link>
          </div>

          {/* Hamburger / Close Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative z-[120] flex items-center justify-center p-3 text-obsidian bg-white/20 backdrop-blur rounded-full"
            aria-label="Toggle Menu"
          >
            <div className="relative w-7 h-7">
              <span className={`absolute inset-0 transition-all duration-500 ${isOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}>
                <Menu size={28} strokeWidth={1.5} />
              </span>
              <span className={`absolute inset-0 transition-all duration-500 ${isOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`}>
                <X size={28} strokeWidth={1.5} />
              </span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Editorial Menu */}
      <div 
        className={`fixed inset-0 z-[110] bg-[#f9f7f2] transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) lg:hidden ${
          isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full justify-center px-10 relative overflow-hidden">
          <div className="space-y-10 relative z-10">
            <span className={`font-manrope text-[12px] tracking-[0.6em] uppercase text-platinum font-bold block mb-10 transition-all duration-700 delay-100 ${isOpen ? 'translate-y-0 opacity-80' : 'translate-y-4 opacity-0'}`}>
              The Portfolio
            </span>
            
            {[
              { name: 'Home', path: '/' },
              ...NAV_SECTIONS,
              { name: 'Office', path: '/contact' }
            ].map((link, i) => (
              <Link
                key={link.path}
                to={link.path}
                style={{ 
                  transitionDelay: isOpen ? `${200 + i * 80}ms` : '0ms' 
                }}
                className={`block font-cinzel text-4xl sm:text-5xl tracking-widest uppercase transition-all duration-700 ease-out font-bold ${
                  isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } ${location.pathname === link.path ? 'text-gold' : 'text-obsidian hover:text-gold'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div 
            className={`mt-20 pt-10 border-t border-obsidian/10 space-y-6 transition-all duration-700 ease-out ${
              isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: isOpen ? '800ms' : '0ms' }}
          >
            <p className="font-manrope text-sm tracking-[0.2em] uppercase text-obsidian font-bold">{BRAND.email}</p>
            <div className="flex gap-8">
               <a href={BRAND.instagram} target="_blank" className="font-manrope text-xs tracking-[0.3em] uppercase text-platinum font-bold hover:text-gold transition-colors">Instagram</a>
               <a href={BRAND.youtube} target="_blank" className="font-manrope text-xs tracking-[0.3em] uppercase text-platinum font-bold hover:text-gold transition-colors">Youtube</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
