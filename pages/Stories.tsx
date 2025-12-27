
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GALLERY_DATABASE } from '../constants.tsx';
import { Plus, Settings2, Trash2, X, Upload, Loader2, MapPin, User, FileText, Image as ImageIcon } from 'lucide-react';
import { Story } from '../types.ts';

const Stories: React.FC = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Form State
  const [newStory, setNewStory] = useState({
    clientName: '',
    location: '',
    description: '',
    image: '',
    images: [] as string[]
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadStories = () => {
    const savedStoriesJson = localStorage.getItem('ak_brothers_local_stories');
    const localStories = savedStoriesJson ? JSON.parse(savedStoriesJson) : [];
    setStories([...GALLERY_DATABASE.stories, ...localStories]);
  };

  useEffect(() => {
    loadStories();
  }, []);

  const compressImage = (file: File, quality = 0.7, maxWidth = 1200): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
      };
      reader.onerror = reject;
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    if (files.length === 0) return;

    setIsProcessing(true);
    try {
      const compressedImages = await Promise.all(
        files.map(file => compressImage(file))
      );
      
      setNewStory(prev => ({ 
        ...prev, 
        image: prev.image || compressedImages[0], 
        images: [...prev.images, ...compressedImages]
      }));
    } catch (err) {
      alert("Failed to process images.");
    } finally {
      setIsProcessing(false);
    }
  };

  const saveStory = () => {
    if (!newStory.clientName || !newStory.image) {
      alert("Client name and at least one image are required.");
      return;
    }

    const storyToAdd: Story = {
      ...newStory,
      id: `local-story-${Date.now()}`
    };

    const savedJson = localStorage.getItem('ak_brothers_local_stories');
    const localList = savedJson ? JSON.parse(savedJson) : [];
    const newLocalList = [...localList, storyToAdd];

    try {
      localStorage.setItem('ak_brothers_local_stories', JSON.stringify(newLocalList));
      loadStories();
      setShowAddModal(false);
      setNewStory({ clientName: '', location: '', description: '', image: '', images: [] });
    } catch (e) {
      alert("Storage limit reached. Try using fewer or smaller images.");
    }
  };

  const removeStory = (id: string) => {
    if (GALLERY_DATABASE.stories.find(s => s.id === id)) {
      alert("Core collection stories are protected.");
      return;
    }

    const savedJson = localStorage.getItem('ak_brothers_local_stories');
    if (savedJson) {
      const localList = JSON.parse(savedJson);
      const newLocalList = localList.filter((s: Story) => s.id !== id);
      localStorage.setItem('ak_brothers_local_stories', JSON.stringify(newLocalList));
      loadStories();
    }
  };

  return (
    <div className="pt-32 md:pt-56 min-h-screen bg-[#f9f7f2] pb-32 selection:bg-gold/10">
      <header className="px-6 mb-20 md:mb-32 text-center max-w-4xl mx-auto">
        <span className="text-gold font-cinzel text-[13px] tracking-[1em] font-bold uppercase block mb-8 opacity-90">The Narrative Library</span>
        <h1 className="font-cinzel text-4xl md:text-8xl text-obsidian tracking-tighter uppercase font-bold mb-10">Wedding Stories</h1>
        <div className="w-16 h-[1px] bg-gold/40 mx-auto mb-16" />
        
        <button 
          onClick={() => setIsAdminMode(!isAdminMode)}
          className={`flex items-center gap-4 px-10 py-4 mx-auto border-2 rounded-full font-cinzel text-[11px] tracking-[0.4em] font-bold uppercase transition-all duration-500 ${isAdminMode ? 'text-gold border-gold/40 bg-gold/5 shadow-2xl' : 'text-platinum/60 border-black/10 hover:text-obsidian hover:border-black/30'}`}
        >
          <Settings2 size={16} /> {isAdminMode ? 'Finish Curation' : 'Curation Mode'}
        </button>
      </header>

      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-36">
          
          <div 
            onClick={() => setShowAddModal(true)}
            className="flex flex-col cursor-pointer group"
          >
            <div className="w-full aspect-[4/5] bg-white border-2 border-black/5 flex flex-col items-center justify-center transition-all duration-700 group-hover:shadow-[0_50px_120px_-30px_rgba(212,175,55,0.2)] mb-12 relative overflow-hidden rounded-2xl">
               <div className="absolute inset-0 bg-gold/[0.03] opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-20 h-20 rounded-full border-2 border-black/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-gold group-hover:border-gold transition-all duration-700 relative z-10">
                <Plus size={32} className="text-obsidian group-hover:text-white" />
              </div>
              <span className="font-cinzel text-[12px] tracking-[0.6em] text-obsidian uppercase font-bold group-hover:text-gold transition-colors relative z-10">Submit Your Story</span>
            </div>
          </div>

          {stories.map((story) => (
            <div key={story.id} className="group flex flex-col relative">
              <Link 
                to={`/stories/${story.id}`}
                className="no-underline flex flex-col"
              >
                <div className="w-full aspect-[4/5] bg-obsidian/5 overflow-hidden mb-12 relative shadow-3xl shadow-black/10 rounded-2xl">
                  <img 
                    src={story.image} 
                    alt={story.clientName} 
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur px-6 py-3 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 rounded-lg">
                    <ImageIcon size={16} className="text-gold" />
                    <span className="font-cinzel text-[11px] tracking-widest text-obsidian uppercase font-bold">View Gallery</span>
                  </div>
                </div>

                <div className="text-center px-6">
                  <h3 className="font-cinzel text-3xl md:text-5xl text-obsidian tracking-tight uppercase mb-4 transition-colors group-hover:text-gold font-bold">
                    {story.clientName}
                  </h3>
                  <p className="font-manrope text-[12px] tracking-[0.5em] uppercase text-platinum font-bold opacity-70">
                    {story.location}
                  </p>
                </div>
              </Link>

              {isAdminMode && !GALLERY_DATABASE.stories.find(s => s.id === story.id) && (
                <button 
                  onClick={() => removeStory(story.id)}
                  className="absolute top-8 right-8 z-20 bg-white p-5 rounded-full text-red-500 shadow-3xl hover:bg-red-500 hover:text-white transition-all hover:scale-110 flex items-center justify-center border-2 border-black/5"
                >
                  <Trash2 size={24} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Add Story Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-obsidian/95 backdrop-blur-xl" onClick={() => setShowAddModal(false)} />
          <div className="relative bg-[#fdfcfb] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-10 md:p-20 rounded-[3rem]">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-12 right-12 text-obsidian/30 hover:text-gold transition-colors p-3"
            >
              <X size={32} />
            </button>

            <header className="mb-20 text-center">
              <span className="text-gold font-cinzel text-[12px] tracking-[1em] font-bold uppercase block mb-6">Submission</span>
              <h2 className="font-cinzel text-4xl text-obsidian uppercase tracking-widest font-bold mb-6">Curate Your Tale</h2>
              <div className="w-16 h-[1px] bg-gold/30 mx-auto" />
            </header>

            <div className="space-y-16">
              <div className="space-y-6">
                <label className="font-cinzel text-[13px] tracking-[0.5em] uppercase text-platinum font-bold block ml-2">Collection Upload</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="relative min-h-[250px] bg-[#f9f7f2] border-2 border-dashed border-black/10 flex flex-col items-center justify-center cursor-pointer group hover:bg-gold/[0.04] hover:border-gold/30 transition-all overflow-hidden rounded-3xl p-10"
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    accept="image/*" 
                    multiple 
                  />
                  
                  {isProcessing ? (
                    <Loader2 className="animate-spin text-gold" size={40} />
                  ) : newStory.images.length > 0 ? (
                    <div className="grid grid-cols-4 md:grid-cols-6 gap-6 w-full">
                      {newStory.images.map((img, i) => (
                        <div key={i} className="aspect-square relative rounded-xl overflow-hidden border-2 border-black/5">
                          <img src={img} className="w-full h-full object-cover" />
                          {i === 0 && <div className="absolute top-2 left-2 bg-gold text-white text-[9px] px-2 py-1 rounded font-cinzel tracking-widest uppercase font-bold">Cover</div>}
                        </div>
                      ))}
                      <div className="aspect-square flex items-center justify-center bg-white border-2 border-dashed border-black/10 rounded-xl text-platinum hover:text-gold transition-colors">
                        <Plus size={24} />
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="mx-auto text-platinum/30 mb-8 group-hover:text-gold transition-colors" size={48} strokeWidth={1} />
                      <span className="font-cinzel text-[12px] tracking-[0.5em] uppercase text-platinum font-bold group-hover:text-gold transition-colors">Select Wedding Images</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <label className="font-cinzel text-[13px] tracking-[0.5em] uppercase text-platinum font-bold block ml-2">Couple Names</label>
                  <input 
                    type="text" 
                    placeholder="E.G. SIDDHARTH & ANANYA" 
                    className="w-full bg-[#f9f7f2] rounded-2xl px-10 py-6 focus:outline-none focus:ring-2 focus:ring-gold/20 font-cinzel text-sm tracking-[0.2em] font-bold text-obsidian border-2 border-transparent transition-all placeholder:text-platinum/40"
                    value={newStory.clientName}
                    onChange={(e) => setNewStory({...newStory, clientName: e.target.value})}
                  />
                </div>

                <div className="space-y-6">
                  <label className="font-cinzel text-[13px] tracking-[0.5em] uppercase text-platinum font-bold block ml-2">Location</label>
                  <input 
                    type="text" 
                    placeholder="E.G. LAKE PALACE, UDAIPUR" 
                    className="w-full bg-[#f9f7f2] rounded-2xl px-10 py-6 focus:outline-none focus:ring-2 focus:ring-gold/20 font-cinzel text-sm tracking-[0.2em] font-bold text-obsidian border-2 border-transparent transition-all placeholder:text-platinum/40"
                    value={newStory.location}
                    onChange={(e) => setNewStory({...newStory, location: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-6">
                <label className="font-cinzel text-[13px] tracking-[0.5em] uppercase text-platinum font-bold block ml-2">The Narrative</label>
                <textarea 
                  placeholder="A BRIEF SUMMARY OF THE STORY..." 
                  rows={4}
                  className="w-full bg-[#f9f7f2] rounded-2xl px-10 py-8 focus:outline-none focus:ring-2 focus:ring-gold/20 font-manrope text-base tracking-wide font-bold text-obsidian resize-none border-2 border-transparent transition-all leading-relaxed placeholder:text-platinum/40"
                  value={newStory.description}
                  onChange={(e) => setNewStory({...newStory, description: e.target.value})}
                />
              </div>

              <button 
                onClick={saveStory}
                disabled={isProcessing || !newStory.clientName || newStory.images.length === 0}
                className="w-full bg-obsidian text-white py-8 rounded-3xl font-cinzel text-[14px] tracking-[0.6em] font-bold uppercase hover:bg-gold hover:text-white transition-all duration-700 shadow-3xl disabled:opacity-20 disabled:cursor-not-allowed"
              >
                Publish Narrative
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stories;
