
import React, { useEffect, useRef, useState } from 'react';
import { GALLERY_DATABASE, BRAND } from '../constants.tsx';
import { Instagram, Plus, Trash2, Camera, X, CheckCircle2, AlertCircle, Loader2, Info, Settings2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UploadTask {
  id: string;
  file: File;
  preview: string;
  status: 'pending' | 'processing' | 'success' | 'error';
  errorMessage?: string;
}

const Images: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [images, setImages] = useState<string[]>([]);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [storageUsage, setStorageUsage] = useState(0);

  // Load images and calculate storage usage
  const loadGallery = () => {
    const savedImagesJson = localStorage.getItem('ak_brothers_local_portraits');
    const localList = savedImagesJson ? JSON.parse(savedImagesJson) : [];
    setImages([...GALLERY_DATABASE.portraits, ...localList]);
    
    // Calculate approximate storage usage (localStorage limit is ~5MB)
    const usage = savedImagesJson ? (savedImagesJson.length * 2) / (1024 * 1024) : 0;
    setStorageUsage(usage);
  };

  useEffect(() => {
    loadGallery();
  }, []);

  useEffect(() => {
    if (images.length > 0) {
      const ctx = gsap.context(() => {
        gsap.from('.portrait-item', {
          opacity: 0,
          y: 30,
          duration: 0.8,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 92%',
          }
        });
      }, gridRef);
      return () => ctx.revert();
    }
  }, [images]);

  // Image Compression Logic
  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1600;
          let width = img.width;
          let height = img.height;

          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Export as compressed JPEG
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          resolve(dataUrl);
        };
        img.onerror = reject;
      };
      reader.onerror = reject;
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    if (files.length === 0) return;

    setIsUploading(true);
    const successfulBase64s: string[] = [];

    for (const file of files) {
      try {
        const compressed = await compressImage(file);
        successfulBase64s.push(compressed);
      } catch (err) {
        console.error("Compression failed for file", file.name);
      }
    }

    if (successfulBase64s.length > 0) {
      const savedJson = localStorage.getItem('ak_brothers_local_portraits');
      const localList = savedJson ? JSON.parse(savedJson) : [];
      const newLocalList = [...localList, ...successfulBase64s];
      
      try {
        localStorage.setItem('ak_brothers_local_portraits', JSON.stringify(newLocalList));
        loadGallery();
      } catch (error) {
        alert("Gallery full. Please remove some images.");
      }
    }

    setIsUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (indexToRemove: number) => {
    const defaultCount = GALLERY_DATABASE.portraits.length;
    if (indexToRemove < defaultCount) {
      alert("Core collection images are protected.");
      return;
    }

    const localIdxToRemove = indexToRemove - defaultCount;
    const savedJson = localStorage.getItem('ak_brothers_local_portraits');
    if (savedJson) {
      const localList = JSON.parse(savedJson);
      const newLocalList = localList.filter((_: any, idx: number) => idx !== localIdxToRemove);
      localStorage.setItem('ak_brothers_local_portraits', JSON.stringify(newLocalList));
      loadGallery();
    }
  };

  return (
    <div className="pt-24 md:pt-48 min-h-screen bg-obsidian pb-24 selection:bg-gold/30">
      {/* Header */}
      <section className="px-4 mb-16 md:mb-24 text-center relative max-w-4xl mx-auto">
        <span className="text-gold font-cinzel text-[8px] md:text-[10px] tracking-[0.8em] md:tracking-[1.2em] uppercase mb-4 block opacity-50 leading-none">The Portfolio</span>
        <h1 className="font-cinzel text-4xl md:text-8xl text-silver tracking-tighter leading-none uppercase">Portraits</h1>
        <div className="w-12 h-[1px] bg-gold/20 mx-auto mt-8" />
        
        <div className="mt-12 flex items-center justify-center gap-6">
          <button 
            onClick={() => setIsAdminMode(!isAdminMode)}
            className={`flex items-center gap-3 px-6 py-2 border rounded-full font-cinzel text-[9px] tracking-[0.3em] uppercase transition-all duration-500 ${isAdminMode ? 'text-gold border-gold/40 bg-gold/5 shadow-[0_0_20px_rgba(212,175,55,0.1)]' : 'text-platinum/20 border-white/5 hover:text-platinum/40'}`}
          >
            <Settings2 size={12} /> {isAdminMode ? 'Exit Manager' : 'Manage Gallery'}
          </button>
          
          {isAdminMode && (
            <div className="flex items-center gap-3">
              <div className="w-24 h-[1px] bg-white/10 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${storageUsage > 4 ? 'bg-red-500' : 'bg-gold'}`} 
                  style={{ width: `${Math.min((storageUsage / 5) * 100, 100)}%` }} 
                />
              </div>
              <span className="text-[8px] tracking-widest text-platinum/40 uppercase">
                {storageUsage.toFixed(1)}MB Used
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Portraits Grid */}
      <div className="container mx-auto px-4 md:px-6 lg:px-20 max-w-7xl">
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 lg:gap-12">
          
          {/* Upload Tile - Always available for intuitive access */}
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="portrait-item relative aspect-square overflow-hidden bg-charcoal/30 group border border-dashed border-gold/20 flex flex-col items-center justify-center cursor-pointer transition-all duration-500 hover:bg-gold/5 hover:border-gold/40"
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*" 
              multiple 
            />
            {isUploading ? (
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="text-gold animate-spin" size={32} />
                <span className="font-cinzel text-[8px] tracking-[0.4em] text-gold uppercase">Processing...</span>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full border border-gold/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-700">
                  <Plus size={24} className="text-gold" />
                </div>
                <span className="font-cinzel text-[9px] tracking-[0.5em] text-platinum/40 uppercase group-hover:text-gold transition-colors">Add to Gallery</span>
              </>
            )}
          </div>

          {images.map((image, index) => (
            <div key={index} className="portrait-item relative aspect-square overflow-hidden bg-charcoal group border border-white/5 shadow-2xl">
              <img src={image} className="w-full h-full object-cover transition-transform duration-[2.2s] cubic-bezier(0.4, 0, 0.2, 1) group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-black/30 opacity-0 active:opacity-100 md:group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              {isAdminMode && index >= GALLERY_DATABASE.portraits.length && (
                <button 
                  onClick={(e) => { e.stopPropagation(); removeImage(index); }}
                  className="absolute top-6 right-6 z-20 bg-red-500/90 p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-red-600 shadow-2xl hover:scale-110 flex items-center justify-center"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Instagram Footer */}
        <div className="mt-32 md:mt-48 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-[1px] bg-gold/10 mb-12" />
          <a href={BRAND.instagram} target="_blank" className="group flex flex-col items-center gap-8">
            <div className="w-16 h-16 border border-gold/10 rounded-full flex items-center justify-center group-hover:border-gold/50 group-hover:bg-gold/5 transition-all duration-700">
              <Instagram size={24} className="text-gold group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="space-y-4">
              <span className="font-cinzel text-xs tracking-[0.6em] text-silver uppercase group-hover:text-gold transition-colors duration-500">Live Narrative Feed</span>
              <p className="text-platinum/20 text-[10px] tracking-[0.3em] font-light uppercase">Updates from the world of AK Brothers</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Images;
