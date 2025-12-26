
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { BRAND } from '../constants.tsx';

const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian border-t border-white/5 py-20 md:py-24 w-full">
      <div className="container mx-auto px-6 lg:px-20 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 text-center sm:text-left">
          <div className="col-span-1 sm:col-span-2 flex flex-col items-center sm:items-start">
            <Link to="/" className="inline-block mb-10">
              <img src={BRAND.logo} alt={BRAND.name} className="h-16 md:h-20 opacity-90" />
            </Link>
            <p className="text-platinum max-w-md font-light leading-loose text-sm tracking-wide mb-10">
              Crafting cinematic legacies for the world's most distinguished couples. {BRAND.name} specializes in high-contrast, emotional storytelling that transcends time.
            </p>
            <div className="flex space-x-8">
              <a href={BRAND.instagram} target="_blank" className="text-silver hover:text-gold transition-all min-h-[44px] flex items-center" aria-label="Instagram"><Instagram size={24} /></a>
              <a href={BRAND.youtube} target="_blank" className="text-silver hover:text-gold transition-all min-h-[44px] flex items-center" aria-label="Youtube"><Youtube size={24} /></a>
              <a href="#" className="text-silver hover:text-gold transition-all min-h-[44px] flex items-center" aria-label="Facebook"><Facebook size={24} /></a>
            </div>
          </div>
          
          <div className="pt-4 flex flex-col items-center sm:items-start">
            <h4 className="font-cinzel text-gold text-[11px] md:text-xs tracking-[0.4em] uppercase mb-8 md:mb-10">Portfolio</h4>
            <ul className="space-y-5 text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-platinum font-light">
              <li><Link to="/images" className="hover:text-gold transition-colors block py-1 min-h-[44px] flex items-center justify-center sm:justify-start">Portraits</Link></li>
              <li><Link to="/stories" className="hover:text-gold transition-colors block py-1 min-h-[44px] flex items-center justify-center sm:justify-start">Wedding Stories</Link></li>
              <li><Link to="/films" className="hover:text-gold transition-colors block py-1 min-h-[44px] flex items-center justify-center sm:justify-start">Films</Link></li>
              <li><Link to="/pre-weddings" className="hover:text-gold transition-colors block py-1 min-h-[44px] flex items-center justify-center sm:justify-start">Pre-Weddings</Link></li>
            </ul>
          </div>

          <div className="pt-4 flex flex-col items-center sm:items-start">
            <h4 className="font-cinzel text-gold text-[11px] md:text-xs tracking-[0.4em] uppercase mb-8 md:mb-10">Office</h4>
            <div className="space-y-6 text-sm text-platinum font-light leading-relaxed">
              <p className="flex flex-col items-center sm:items-start sm:flex-row gap-4">
                <MapPin size={20} className="text-gold flex-shrink-0" /> 
                <span>{BRAND.address}</span>
              </p>
              <p className="flex flex-col items-center sm:items-start sm:flex-row gap-4 min-h-[44px]">
                <Mail size={18} className="text-gold" /> {BRAND.email}
              </p>
              <p className="flex flex-col items-center sm:items-start sm:flex-row gap-4 min-h-[44px]">
                <Phone size={18} className="text-gold" /> +91 {BRAND.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 text-[10px] tracking-[0.4em] uppercase text-platinum/40 font-cinzel text-center">
          <p>© 2024 {BRAND.name.toUpperCase()}. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10">
            <Link to="/faq" className="hover:text-gold transition-colors min-h-[44px] flex items-center">FAQ</Link>
            <Link to="/contact" className="hover:text-gold transition-colors min-h-[44px] flex items-center">Booking</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
