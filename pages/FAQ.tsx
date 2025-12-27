
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  { 
    q: 'Do you travel for destination weddings?', 
    a: 'Absolutely! We have captured love stories across 15+ countries. Travel and accommodation are typically handled by the client, but we offer competitive destination packages.' 
  },
  { 
    q: 'How long until we receive our photos?', 
    a: 'We provide a "First Look" teaser gallery (20-30 images) within 7 days. The full high-resolution gallery is typically delivered within 8-10 weeks after thorough post-production.' 
  },
  { 
    q: 'Do you provide raw footage?', 
    a: 'We believe our editing is a crucial part of our art. We do not provide unedited raw files, but we ensure our final deliveries are comprehensive.' 
  },
  { 
    q: 'What is your booking process?', 
    a: 'A 40% advance payment secures your date. The remaining balance is split: 40% on the wedding day and 20% upon delivery of the first set of images.' 
  },
];

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="pt-32 pb-40 bg-obsidian min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-24">
          <h1 className="font-cinzel text-4xl md:text-7xl text-silver mb-8 uppercase tracking-[0.2em] font-bold">Inquiry Center</h1>
          <div className="w-24 h-[1px] bg-gold mx-auto mb-12" />
          <p className="text-platinum text-lg md:text-xl font-bold opacity-70 tracking-wide">Everything you need to know about working with AK BROTHERS.</p>
        </div>

        <div className="space-y-6">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="border-2 border-white/5 bg-charcoal/30 overflow-hidden rounded-xl">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-10 text-left transition-colors hover:bg-white/10"
              >
                <span className="font-cinzel text-xl md:text-2xl text-silver font-bold tracking-wide">{faq.q}</span>
                <span className="text-gold">
                  {openIdx === idx ? <Minus size={24} strokeWidth={2.5} /> : <Plus size={24} strokeWidth={2.5} />}
                </span>
              </button>
              <div className={`transition-all duration-500 ease-in-out ${openIdx === idx ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="p-10 pt-0 text-platinum text-base md:text-lg font-bold leading-relaxed border-t border-white/10 opacity-80">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-28 p-12 text-center border-t border-white/10">
           <h3 className="font-cinzel text-silver text-2xl md:text-3xl mb-6 uppercase tracking-widest font-bold">Still have questions?</h3>
           <p className="text-platinum text-sm md:text-base mb-12 font-bold opacity-60">Our concierge team is available 24/7 for consultation.</p>
           <a href={`mailto:aakashbatham19@gmail.com`} className="text-gold font-cinzel text-sm md:text-base tracking-[0.6em] uppercase border-b-2 border-gold/40 pb-2 hover:border-gold transition-all font-bold">Contact Support</a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
