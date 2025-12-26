
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Instagram } from 'lucide-react';
import { WHATSAPP_NUMBER, BRAND } from '../constants.tsx';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', date: '', location: '', message: '' });

  const handleWhatsApp = () => {
    const text = `Hi ${BRAND.name}! I'd like to inquire about booking my wedding on ${formState.date || '[Date]'}. My name is ${formState.name || '[Name]'}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="pt-24 md:pt-48 pb-20 md:pb-32 bg-obsidian min-h-screen w-full">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <header className="mb-16 md:mb-24 text-center lg:text-left">
           <span className="text-gold font-cinzel text-[10px] tracking-[0.8em] md:tracking-[1em] uppercase block mb-6">Concierge</span>
           <h1 className="font-cinzel text-3xl sm:text-5xl md:text-8xl text-silver tracking-tighter leading-tight mb-8">
             RESERVE <br className="hidden md:block" /><span className="text-gold italic uppercase">Your Session</span>
           </h1>
           <div className="w-16 md:w-24 h-[1px] bg-gold opacity-30 mx-auto lg:mx-0" />
        </header>

        <div className="grid lg:grid-cols-2 gap-16 md:gap-32 w-full">
          {/* Info Side */}
          <div className="space-y-12 md:space-y-20 order-2 lg:order-1">
            <div className="text-center lg:text-left">
              <p className="text-platinum/60 text-base md:text-lg font-light leading-relaxed max-w-md mb-12 mx-auto lg:mx-0">
                We take on a limited number of commissions each year to ensure every session receives the artistic attention it deserves.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 text-center lg:text-left">
                <div className="space-y-3">
                  <h4 className="text-[10px] text-gold font-cinzel tracking-widest uppercase opacity-60">Corporate Office</h4>
                  <p className="text-silver text-sm leading-relaxed font-light">{BRAND.address}</p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-[10px] text-gold font-cinzel tracking-widest uppercase opacity-60">Direct Inquiries</h4>
                  <a href={`mailto:${BRAND.email}`} className="text-silver text-sm hover:text-gold transition-colors block font-light">{BRAND.email}</a>
                  <p className="text-silver text-sm font-light">+91 {BRAND.phone}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 max-w-md mx-auto lg:mx-0">
              <button 
                onClick={handleWhatsApp}
                className="w-full min-h-[56px] flex items-center justify-center gap-4 bg-green-600/10 border border-green-600/30 hover:bg-green-600 text-green-500 hover:text-white px-8 font-cinzel text-[10px] tracking-[0.3em] uppercase transition-all duration-500"
              >
                <MessageCircle size={18} /> WhatsApp Concierge
              </button>
              <a 
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[56px] flex items-center justify-center gap-4 border border-white/10 hover:border-gold px-8 font-cinzel text-[10px] tracking-[0.3em] uppercase transition-all duration-500"
              >
                <Instagram size={18} /> Follow Artistry
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-charcoal/50 p-6 sm:p-10 md:p-16 border border-white/5 relative order-1 lg:order-2 w-full">
            <div className="absolute top-0 left-0 w-1 h-12 bg-gold" />
            <form className="space-y-8 md:space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-3">
                <label className="text-[9px] tracking-[0.4em] uppercase text-gold/60 font-cinzel">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b border-white/10 py-3 text-silver focus:outline-none focus:border-gold transition-colors text-base md:text-sm font-light" 
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
                <div className="space-y-3">
                  <label className="text-[9px] tracking-[0.4em] uppercase text-gold/60 font-cinzel">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="email@example.com"
                    className="w-full bg-transparent border-b border-white/10 py-3 text-silver focus:outline-none focus:border-gold transition-colors text-base md:text-sm font-light" 
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[9px] tracking-[0.4em] uppercase text-gold/60 font-cinzel">Event Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-transparent border-b border-white/10 py-3 text-silver focus:outline-none focus:border-gold transition-colors text-base md:text-sm font-light appearance-none" 
                    onChange={(e) => setFormState({...formState, date: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[9px] tracking-[0.4em] uppercase text-gold/60 font-cinzel">Vision & Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Share your story with us..."
                  className="w-full bg-transparent border-b border-white/10 py-3 text-silver focus:outline-none focus:border-gold transition-colors text-base md:text-sm font-light resize-none" 
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                />
              </div>

              <button className="w-full bg-gold text-obsidian min-h-[60px] px-8 font-cinzel text-[11px] tracking-[0.5em] uppercase hover:bg-white transition-all duration-500 shadow-2xl">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
