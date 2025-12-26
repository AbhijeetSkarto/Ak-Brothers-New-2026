
import React, { useEffect, useRef, useState } from 'react';
import { GALLERY_DATABASE, BRAND } from '../constants.tsx';
import { Instagram, Plus, Trash2, Camera, Upload, X, CheckCircle2, AlertCircle, Loader2, Info } from 'lucide-react';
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
  const [uploadTasks, setUploadTasks] = useState<UploadTask[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [storageUsage, setStorageUsage] = useState(0);

  // Load images and calculate storage usage
  const loadGallery = () => {
    const savedImagesJson = localStorage.getItem('ak_brothers_local_portraits');
    const localList = savedImagesJson ? JSON.parse(savedImagesJson) : [];
    setImages([...GALLERY_DATABASE.portraits, ...localList]);
    
    // Calculate approximate storage usage (localStorage limit is ~5MB)
    const usage = savedImagesJson ? (savedImagesJson.length * 2) / (1024 * 1024) : 0; // UTF-16 uses 2 bytes per char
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    if (files.length === 0) return;

    const newTasks: UploadTask[] = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      preview: URL.createObjectURL(file),
      status: 'pending'
    }));

    setUploadTasks(prev => [...prev, ...newTasks]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeTask = (id: string) => {
    setUploadTasks(prev => {
      const task = prev.find(t => t.id === id);
      if (task) URL.revokeObjectURL(task.preview);
      return prev.filter(t => t.id !== id);
    });
  };

  const processUploads = async () => {
    if (uploadTasks.length === 0) return;
    setIsProcessing(true);

    const successfulBase64s: string[] = [];
    const updatedTasks = [...uploadTasks];

    for (let i = 0; i < updatedTasks.length; i++) {
      const task = updatedTasks[i];
      if (task.status === 'success') continue;

      updatedTasks[i] = { ...task, status: 'processing' };
      setUploadTasks([...updatedTasks]);

      try {
        // Optimization: For production, we would resize images here
        const base64 = await fileToBase64(task.file);
        successfulBase64s.push(base64);
        updatedTasks[i] = { ...updatedTasks[i], status: 'success' };
      } catch (err) {
        updatedTasks[i] = { ...updatedTasks[i], status: 'error', errorMessage: 'Processing failed' };
      }
      setUploadTasks([...updatedTasks]);
    }

    if (successfulBase64s.length > 0) {
      const savedJson = localStorage.getItem('ak_brothers_local_portraits');
      const localList = savedJson ? JSON.parse(savedJson) : [];
      const newLocalList = [...localList, ...successfulBase64s];
      
      try {
        localStorage.setItem('ak_brothers_local_portraits', JSON.stringify(newLocalList));
        loadGallery();
        setTimeout(() => {
          setUploadTasks([]);
          setIsProcessing(false);
        }, 1000);
      } catch (error) {
        alert("CRITICAL ERROR: Browser storage is full! Please remove some uploaded images before adding more.");
        setIsProcessing(false);
      }
    } else {
      setIsProcessing(false);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const removeImage = (indexToRemove: number) => {
    const defaultCount = GALLERY_DATABASE.portraits.length;
    if (indexToRemove < defaultCount) {
      alert("Core collection images are protected.");
      return;
    }

    const updatedImages = images.filter((_, idx) => idx !== indexToRemove);
    setImages(updatedImages);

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
        
        <button 
          onClick={() => setIsAdminMode(!isAdminMode)}
          className={`mt-10 px-6 py-2.5 border rounded-full font-cinzel text-[9px] tracking-[0.3em] uppercase transition-all duration-500 ${isAdminMode ? 'text-gold border-gold/40 bg-gold/5' : 'text-platinum/20 border-white/5 hover:text-platinum/40'}`}
        >
          {isAdminMode ? 'Close Manager' : 'Manage Gallery'}
        </button>
      </section>

      {/* Upload Manager Tray */}
      {isAdminMode && (
        <div className="container mx-auto px-4 md:px-6 lg:px-20 max-w-7xl mb-20 animate-in fade-in slide-in-from-top-6 duration-700">
          <div className="bg-charcoal/80 backdrop-blur-xl border border-gold/10 p-8 md:p-12 rounded-sm shadow-2xl">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-10">
              <div className="flex-grow">
                <h3 className="font-cinzel text-gold text-xs tracking-[0.4em] uppercase mb-3">Upload Manager</h3>
                <div className="flex items-center gap-4">
                  <div className="flex-grow h-1 bg-white/5 rounded-full overflow-hidden max-w-xs">
                    <div 
                      className={`h-full transition-all duration-1000 ${storageUsage > 4 ? 'bg-red-500' : 'bg-gold'}`} 
                      style={{ width: `${Math.min((storageUsage / 5) * 100, 100)}%` }} 
                    />
                  </div>
                  <span className="text-[9px] tracking-widest text-platinum/40 uppercase">
                    Storage: {storageUsage.toFixed(1)}MB / 5MB
                  </span>
                </div>
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 md:flex-none flex items-center justify-center gap-3 border border-white/10 px-8 py-4 text-silver font-cinzel text-[9px] tracking-[0.2em] uppercase hover:bg-white/5 transition-all"
                >
                  <Plus size={14} /> Add Files
                </button>
                <button 
                  disabled={uploadTasks.length === 0 || isProcessing}
                  onClick={processUploads}
                  className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-gold text-obsidian px-10 py-4 font-cinzel text-[9px] tracking-[0.2em] uppercase hover:bg-white transition-all disabled:opacity-20 shadow-lg"
                >
                  {isProcessing ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />} 
                  {isProcessing ? 'Processing...' : 'Confirm Gallery Update'}
                </button>
              </div>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" multiple />
            </header>

            {uploadTasks.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                {uploadTasks.map((task) => (
                  <div key={task.id} className="relative aspect-square bg-obsidian border border-white/10 group overflow-hidden">
                    <img src={task.preview} className={`w-full h-full object-cover transition-opacity duration-500 ${task.status === 'pending' ? 'opacity-40' : 'opacity-80'}`} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 backdrop-blur-[1px]">
                      {task.status === 'pending' && (
                        <button onClick={() => removeTask(task.id)} className="p-2 bg-obsidian text-white rounded-full hover:bg-red-500 transition-colors">
                          <X size={14} />
                        </button>
                      )}
                      {task.status === 'processing' && <Loader2 size={20} className="text-gold animate-spin" />}
                      {task.status === 'success' && <CheckCircle2 size={24} className="text-green-500 animate-in zoom-in duration-500" />}
                      {task.status === 'error' && <AlertCircle size={24} className="text-red-500" />}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-white/5 py-16 text-center rounded-sm">
                <Camera size={40} className="mx-auto text-platinum/5 mb-6" />
                <p className="text-platinum/20 text-[10px] tracking-[0.5em] uppercase">Queue empty — Waiting for selection</p>
              </div>
            )}
            
            <div className="mt-8 flex items-center gap-3 text-platinum/30 text-[9px] tracking-widest uppercase bg-white/2 p-4 rounded">
              <Info size={14} />
              <span>Tip: Browser storage is limited. For large permanent portfolios, please use external image URLs in constants.tsx</span>
            </div>
          </div>
        </div>
      )}

      {/* Portraits Grid */}
      <div className="container mx-auto px-4 md:px-6 lg:px-20 max-w-7xl">
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 lg:gap-12">
          {images.map((image, index) => (
            <div key={index} className="portrait-item relative aspect-square overflow-hidden bg-charcoal group border border-white/5 shadow-2xl">
              <img src={image} className="w-full h-full object-cover transition-transform duration-[2.2s] cubic-bezier(0.4, 0, 0.2, 1) group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-black/30 opacity-0 active:opacity-100 md:group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              {isAdminMode && index >= GALLERY_DATABASE.portraits.length && (
                <button 
                  onClick={(e) => { e.stopPropagation(); removeImage(index); }}
                  className="absolute top-6 right-6 z-20 bg-red-500/90 p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-red-600 shadow-2xl hover:scale-110"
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
