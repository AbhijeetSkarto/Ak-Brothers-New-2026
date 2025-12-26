
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_SECTIONS } from '../constants.tsx';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync scroll lock with menu state
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
    }
  }, [isOpen]);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Custom mobile order and naming as per requirements
  const mobileMenuItems = [
    { name: 'Home', path: '/' },
    { name: 'Stories', path: '/stories' },
    { name: 'Portraits', path: '/images' },
    { name: 'Pre-Wedding', path: '/pre-weddings' },
    { name: 'Wedding / PhotoBook', path: '/photobooks' },
    { name: 'Films', path: '/films' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled || isOpen ? 'bg-obsidian/95 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group relative z-[120]">
          <img 
            src={BRAND.logo} 
            alt={BRAND.name} 
            className={`transition-all duration-500 ${isScrolled ? 'h-10 md:h-10' : 'h-12 md:h-14'} group-hover:scale-105`}
          />
          <span className="hidden sm:block font-cinzel text-[10px] md:text-xs tracking-[0.4em] text-silver group-hover:text-gold transition-colors uppercase leading-none">{BRAND.name}</span>
        </Link>

        {/* Desktop Links - Untouched as per request */}
        <div className="hidden lg:flex items-center space-x-6 xl:space-x-10">
          {NAV_SECTIONS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative font-cinzel text-[10px] tracking-[0.2em] uppercase transition-all duration-300 
                after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:h-[1px] after:bg-gold after:transition-all after:duration-300
                ${location.pathname === link.path 
                  ? 'text-gold after:w-full' 
                  : 'text-platinum/60 hover:text-gold after:w-0 hover:after:w-full'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/contact" 
            className="bg-gold/10 border border-gold/40 px-6 py-2.5 text-[10px] tracking-[0.3em] uppercase text-gold hover:bg-gold hover:text-obsidian transition-all"
          >
            Connect
          </Link>
        </div>

        {/* Mobile Toggle Button - Strictly visible and high contrast */}
        <button 
          onClick={toggleMenu} 
          className="lg:hidden relative z-[120] text-gold p-3 -mr-2 flex items-center justify-center bg-gold/5 rounded-full border border-gold/10 active:scale-95 transition-transform" 
          aria-label={isOpen ? "Close Menu" : "Open Menu"}
        >
          {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Redesigned Mobile Drawer - Full Width Slide-in */}
      <div 
        className={`fixed inset-0 bg-obsidian z-[110] transition-transform duration-500 ease-in-out lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Aesthetic Background Pattern for Luxury Look */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
        
        <div className="h-full w-full flex flex-col justify-center px-8 sm:px-12 py-24 overflow-y-auto">
          {/* Menu Title */}
          <div className="mb-12 border-l-2 border-gold pl-6">
            <span className="text-gold font-cinzel text-[10px] tracking-[0.8em] uppercase block opacity-50 mb-2">Navigation</span>
            <h2 className="text-silver font-cinzel text-2xl tracking-[0.2em] uppercase">The Portfolio</h2>
          </div>

          {/* Navigation Items - 1 per row, min 48px height */}
          <div className="flex flex-col gap-2 w-full">
            {mobileMenuItems.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center w-full min-h-[60px] border-b border-white/5 group transition-all duration-300 ${
                  location.pathname === link.path ? 'pl-4' : 'pl-0'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`font-cinzel text-lg sm:text-xl tracking-[0.3em] uppercase transition-colors duration-300 ${
                    location.pathname === link.path ? 'text-gold' : 'text-silver group-active:text-gold'
                  }`}>
                    {link.name}
                  </span>
                  <div className={`w-8 h-[1px] transition-all duration-500 ${
                    location.pathname === link.path ? 'bg-gold w-12' : 'bg-white/10 w-0 group-active:w-8'
                  }`}></div>
                </div>
              </Link>
            ))}
          </div>

          {/* Contact Details in Menu Footer */}
          <div className="mt-16 pt-10 border-t border-white/5 space-y-4">
             <div className="flex items-center gap-4 text-platinum/40 font-manrope text-[10px] tracking-[0.3em] uppercase">
                <span>Inquiry: {BRAND.email}</span>
             </div>
             <div className="flex items-center gap-4 text-platinum/40 font-manrope text-[10px] tracking-[0.3em] uppercase">
                <span>Call: +91 {BRAND.phone}</span>
             </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
