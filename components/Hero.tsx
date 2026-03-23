import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

const handleScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};

const slideshowImages = [
    { src: 'https://picsum.photos/seed/ledlamp/200/200', alt: 'LED Photo Lamp' },
    { src: 'https://picsum.photos/seed/weddingplate/200/200', alt: 'Wedding Nameplate' },
    { src: 'https://picsum.photos/seed/logomug/200/200', alt: 'Custom Logo Mug' },
    { src: 'https://picsum.photos/seed/3dlogo/200/200', alt: '3D Logo Board' },
    { src: 'https://picsum.photos/seed/customtrophy/200/200', alt: 'Personalized Trophy' },
    { src: 'https://picsum.photos/seed/vinyldecal/200/200', alt: 'Vinyl Sticker' },
    { src: 'https://picsum.photos/seed/corptshirt/200/200', alt: 'Corporate T-Shirt' },
    { src: 'https://picsum.photos/seed/officelogo/200/200', alt: '3D Office Logo' },
    { src: 'https://picsum.photos/seed/eventpanel/200/200', alt: 'Event Decor Panel' },
];

interface HeroProps {
    onNavigate: (page: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="home" className="relative text-white overflow-hidden min-h-screen bg-gray-950">
      <motion.img 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 1.5 }}
        src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop" 
        alt="Modern workshop and fabrication studio" 
        className="absolute inset-0 w-full h-full object-cover" 
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950/20 via-gray-950/60 to-gray-950"></div>
      
      {/* Decorative Organic Blob */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: 0.4, 
          scale: [1, 1.05, 1],
          borderRadius: [
            "60% 40% 30% 70% / 60% 30% 70% 40%",
            "30% 60% 70% 40% / 50% 60% 30% 60%",
            "60% 40% 30% 70% / 60% 30% 70% 40%"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/20 blur-[140px] pointer-events-none z-0"
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center pt-20 pb-64">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-indigo-300 text-sm font-bold mb-8 uppercase tracking-widest"
            >
              <Sparkles size={16} />
              Premium Custom Fabrication
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-9xl font-black text-white uppercase tracking-tighter leading-none"
            >
                Kria<span className="text-indigo-500">Tech</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 text-xl md:text-2xl text-gray-300 max-w-2xl font-medium leading-relaxed"
            >
                Turning your creative visions into high-quality physical realities. From custom signage to personalized gifts.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-6 mt-12"
            >
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onNavigate('trending')}
                    className="group px-10 py-5 text-lg font-black text-white bg-indigo-600 rounded-2xl shadow-2xl shadow-indigo-500/20 hover:bg-indigo-700 transition-all flex items-center gap-3"
                >
                    Explore Trending
                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => handleScroll(e, '#contact')}
                    className="px-10 py-5 text-lg font-black text-white bg-white/5 border-2 border-white/10 rounded-2xl shadow-xl hover:bg-white/10 backdrop-blur-md transition-all"
                >
                    Request a Quote
                </motion.button>
            </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-0 left-0 right-0 h-48 md:h-56 bg-gray-950/40 backdrop-blur-xl border-t border-white/5"
      >
        <div className="flex h-full w-full">
          <button
            onClick={() => onNavigate('trending')}
            className="w-1/3 sm:w-1/4 lg:w-1/5 flex-shrink-0 bg-indigo-600 flex items-center justify-center p-4 text-center cursor-pointer hover:bg-indigo-700 transition-colors group"
          >
            <h3 className="text-white text-lg sm:text-2xl font-black tracking-tighter uppercase group-hover:scale-110 transition-transform">
              Trending<br/><span className="text-indigo-300 text-xs font-bold tracking-widest">Collection</span>
            </h3>
          </button>
          
          <div className="w-2/3 sm:w-3/4 lg:w-4/5 h-full overflow-hidden relative flex items-center">
            <div className="absolute top-0 left-0 h-full flex items-center animate-fast-scroll">
              {[...slideshowImages, ...slideshowImages, ...slideshowImages].map((img, index) => (
                <motion.div 
                  key={index} 
                  whileHover={{ scale: 1.1, y: -10 }}
                  className="flex-shrink-0 w-32 h-32 md:w-40 md:h-40 mx-4 p-1 bg-white/5 rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
                >
                    <img 
                        src={img.src} 
                        alt={img.alt} 
                        className="w-full h-full object-cover rounded-xl"
                        referrerPolicy="no-referrer"
                    />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
