
import React, { useState } from 'react';
import { MessageCircle, Instagram, Send, MapPin, Mail, Sparkles } from 'lucide-react';
import { WHATSAPP_NUMBER, BRAND } from '../constants.tsx';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    brideFirst: '', brideLast: '',
    groomFirst: '', groomLast: '',
    date: '',
    events: '',
    venue: '',
    phone: '',
    email: ''
  });

  const handleWhatsApp = () => {
    const text = `Hi ${BRAND.name}! I'd like to inquire about booking my wedding on ${formState.date || '[Date]'}. My name is ${formState.brideFirst || '[Name]'}. Venue: ${formState.venue || '[Venue]'}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 md:pt-48 md:pb-40 bg-[#fdfcfb] min-h-screen selection:bg-gold/10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-16 md:gap-24 items-start">
          
          {/* Left Column: Branding & Info */}
          <div className="lg:col-span-4 space-y-16">
            <div>
              <span className="text-gold font-cinzel text-[12px] tracking-[1em] font-bold uppercase block mb-8 opacity-90">Concierge</span>
              <h1 className="font-cinzel text-5xl md:text-8xl text-obsidian tracking-tighter leading-[0.9] font-bold mb-12">
                The <br /><span className="text-gold italic">Commission</span>
              </h1>
              <p className="font-manrope text-base md:text-lg text-platinum leading-relaxed font-bold opacity-80 max-w-md">
                We accept a limited number of destination and local commissions annually to ensure unparalleled artistic focus for every couple.
              </p>
            </div>

            <div className="space-y-10 pt-10 border-t border-black/10">
              <div className="flex items-start gap-8 group">
                <div className="w-12 h-12 rounded-full border-2 border-black/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
                  <MapPin size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-cinzel text-[12px] tracking-widest text-platinum font-bold uppercase mb-2">Our Studio</h4>
                  <p className="text-obsidian text-lg font-bold leading-relaxed">{BRAND.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-8 group">
                <div className="w-12 h-12 rounded-full border-2 border-black/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
                  <Mail size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-cinzel text-[12px] tracking-widest text-platinum font-bold uppercase mb-2">Digital Inquiries</h4>
                  <p className="text-obsidian text-lg font-bold">{BRAND.email}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 pt-10">
              <button 
                onClick={handleWhatsApp}
                className="flex items-center justify-center gap-4 px-10 py-5 bg-[#25D366]/10 border-2 border-[#25D366]/30 text-[#25D366] font-cinzel text-[12px] tracking-[0.4em] font-bold uppercase hover:bg-[#25D366] hover:text-white transition-all duration-500 rounded-2xl shadow-lg"
              >
                <MessageCircle size={18} /> WhatsApp Concierge
              </button>
              <a 
                href={BRAND.instagram}
                target="_blank"
                className="flex items-center justify-center gap-4 px-10 py-5 border-2 border-black/10 text-obsidian font-cinzel text-[12px] tracking-[0.4em] font-bold uppercase hover:bg-obsidian hover:text-white transition-all duration-500 rounded-2xl"
              >
                <Instagram size={18} /> Official Narrative
              </a>
            </div>
          </div>

          {/* Right Column: The Mandatory Details Form */}
          <div className="lg:col-span-8 bg-white p-8 md:p-20 rounded-[3rem] shadow-[0_50px_120px_-30px_rgba(0,0,0,0.06)] border border-black/[0.04]">
            <div className="mb-16 border-b border-black/10 pb-10 flex items-center justify-between">
              <div>
                <h2 className="font-cinzel text-sm md:text-base tracking-[0.5em] text-gold font-bold uppercase mb-4">Inquiry Form</h2>
                <p className="font-manrope text-[11px] md:text-xs text-platinum font-bold uppercase tracking-widest opacity-60">Mandatory Details Required</p>
              </div>
              <Sparkles className="text-gold/30" size={32} />
            </div>

            <form className="space-y-16" onSubmit={(e) => e.preventDefault()}>
              {/* Bride Section */}
              <div className="space-y-8">
                <label className="font-cinzel text-[12px] tracking-[0.5em] uppercase text-platinum font-bold flex items-center gap-6">
                  BRIDE <span className="text-[10px] opacity-50 lowercase tracking-normal">(required)</span>
                  <div className="flex-grow h-[1px] bg-black/10" />
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <span className="text-[11px] font-manrope uppercase tracking-widest text-obsidian font-bold ml-1">First Name</span>
                    <input 
                      type="text" 
                      placeholder="e.g. Ananya"
                      className="w-full bg-[#fdfcfb] rounded-2xl px-8 py-5 text-obsidian focus:outline-none focus:ring-2 focus:ring-gold/30 border-2 border-black/5 transition-all text-base font-bold placeholder:text-platinum/40"
                      onChange={(e) => setFormState({...formState, brideFirst: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <span className="text-[11px] font-manrope uppercase tracking-widest text-obsidian font-bold ml-1">Last Name</span>
                    <input 
                      type="text" 
                      placeholder="e.g. Sharma"
                      className="w-full bg-[#fdfcfb] rounded-2xl px-8 py-5 text-obsidian focus:outline-none focus:ring-2 focus:ring-gold/30 border-2 border-black/5 transition-all text-base font-bold placeholder:text-platinum/40"
                      onChange={(e) => setFormState({...formState, brideLast: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              {/* Groom Section */}
              <div className="space-y-8">
                <label className="font-cinzel text-[12px] tracking-[0.5em] uppercase text-platinum font-bold flex items-center gap-6">
                  GROOM <span className="text-[10px] opacity-50 lowercase tracking-normal">(required)</span>
                  <div className="flex-grow h-[1px] bg-black/10" />
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <span className="text-[11px] font-manrope uppercase tracking-widest text-obsidian font-bold ml-1">First Name</span>
                    <input 
                      type="text" 
                      placeholder="e.g. Siddharth"
                      className="w-full bg-[#fdfcfb] rounded-2xl px-8 py-5 text-obsidian focus:outline-none focus:ring-2 focus:ring-gold/30 border-2 border-black/5 transition-all text-base font-bold placeholder:text-platinum/40"
                      onChange={(e) => setFormState({...formState, groomFirst: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <span className="text-[11px] font-manrope uppercase tracking-widest text-obsidian font-bold ml-1">Last Name</span>
                    <input 
                      type="text" 
                      placeholder="e.g. Kapoor"
                      className="w-full bg-[#fdfcfb] rounded-2xl px-8 py-5 text-obsidian focus:outline-none focus:ring-2 focus:ring-gold/30 border-2 border-black/5 transition-all text-base font-bold placeholder:text-platinum/40"
                      onChange={(e) => setFormState({...formState, groomLast: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              {/* Wedding Dates */}
              <div className="space-y-6">
                <label className="font-cinzel text-[12px] tracking-[0.5em] uppercase text-platinum font-bold flex items-center gap-6">
                  YOUR WEDDING DATES <span className="text-[10px] opacity-50 lowercase tracking-normal">(required)</span>
                  <div className="flex-grow h-[1px] bg-black/10" />
                </label>
                <input 
                  type="date" 
                  className="w-full bg-[#fdfcfb] rounded-2xl px-8 py-5 text-obsidian focus:outline-none focus:ring-2 focus:ring-gold/30 border-2 border-black/5 transition-all text-lg font-bold"
                  onChange={(e) => setFormState({...formState, date: e.target.value})}
                />
              </div>

              {/* Event Details */}
              <div className="space-y-6">
                <label className="font-cinzel text-[12px] tracking-[0.5em] uppercase text-platinum font-bold flex items-center gap-6">
                  EVENT DETAILS <span className="text-[10px] opacity-50 lowercase tracking-normal">(required)</span>
                  <div className="flex-grow h-[1px] bg-black/10" />
                </label>
                <span className="text-sm font-manrope uppercase tracking-widest text-obsidian font-bold block ml-1 mb-4">What are the tentative events / functions / timings per day?</span>
                <textarea 
                  rows={4} 
                  placeholder="Tell us about the celebration..."
                  className="w-full bg-[#fdfcfb] rounded-2xl px-8 py-6 text-obsidian focus:outline-none focus:ring-2 focus:ring-gold/30 border-2 border-black/5 transition-all text-base font-bold resize-none leading-relaxed placeholder:text-platinum/40"
                  onChange={(e) => setFormState({...formState, events: e.target.value})}
                />
              </div>

              {/* Venue */}
              <div className="space-y-6">
                <label className="font-cinzel text-[12px] tracking-[0.5em] uppercase text-platinum font-bold flex items-center gap-6">
                  VENUE <span className="text-[10px] opacity-50 lowercase tracking-normal">(required)</span>
                  <div className="flex-grow h-[1px] bg-black/10" />
                </label>
                <span className="text-sm font-manrope uppercase tracking-widest text-obsidian font-bold block ml-1 mb-4">Please mention the hotel, city & the country.</span>
                <input 
                  type="text" 
                  placeholder="e.g. Noor-Us-Sabah Palace, Bhopal"
                  className="w-full bg-[#fdfcfb] rounded-2xl px-8 py-5 text-obsidian focus:outline-none focus:ring-2 focus:ring-gold/30 border-2 border-black/5 transition-all text-base font-bold placeholder:text-platinum/40"
                  onChange={(e) => setFormState({...formState, venue: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <label className="font-cinzel text-[12px] tracking-[0.5em] uppercase text-platinum font-bold flex items-center gap-6">
                    CONTACT NUMBER
                  </label>
                  <input 
                    type="tel" 
                    placeholder="+91 00000 00000"
                    className="w-full bg-[#fdfcfb] rounded-2xl px-8 py-5 text-obsidian focus:outline-none focus:ring-2 focus:ring-gold/30 border-2 border-black/5 transition-all text-base font-bold placeholder:text-platinum/40"
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-6">
                  <label className="font-cinzel text-[12px] tracking-[0.5em] uppercase text-platinum font-bold flex items-center gap-6">
                    YOUR EMAIL
                  </label>
                  <input 
                    type="email" 
                    placeholder="name@example.com"
                    className="w-full bg-[#fdfcfb] rounded-2xl px-8 py-5 text-obsidian focus:outline-none focus:ring-2 focus:ring-gold/30 border-2 border-black/5 transition-all text-base font-bold placeholder:text-platinum/40"
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>
              </div>

              <button className="group w-full bg-gold text-white py-7 px-12 rounded-[2.5rem] font-cinzel text-[13px] tracking-[0.6em] font-bold uppercase hover:bg-obsidian transition-all duration-700 shadow-[0_40px_80px_-20px_rgba(212,175,55,0.5)] hover:shadow-none flex items-center justify-center gap-6 mt-16">
                Secure your date <Send size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
