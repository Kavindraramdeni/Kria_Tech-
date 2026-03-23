import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, X, Camera, Filter, Search } from 'lucide-react';
import { ContactDialog } from './ContactDialog';

// --- Fallback Mock Data ---
const MOCK_PROJECTS = [
  { id: '1', title: 'Illuminated Acrylic Logo', category: 'Signage', description: 'A sleek, front-lit acrylic sign for a tech startup.', imageSrc: 'https://picsum.photos/seed/sign1/600/600' },
  { id: '2', title: 'Interactive Learning Puzzle', category: 'Educational', description: 'Custom wooden alphabet puzzle for early childhood education.', imageSrc: 'https://picsum.photos/seed/edu1/600/600' },
  { id: '3', title: 'Team Building Apparel', category: 'Apparel', description: 'Premium embroidered polos for corporate retreats.', imageSrc: 'https://picsum.photos/seed/app1/600/600' },
  { id: '4', title: 'Bespoke Wedding Nameplate', category: 'Decor', description: 'Elegant gold-mirror acrylic name board for the big day.', imageSrc: 'https://picsum.photos/seed/decor1/600/600' },
  { id: '5', title: 'Employee Recognition Award', category: 'Corporate', description: '3D laser-engraved glass trophy for high achievers.', imageSrc: 'https://picsum.photos/seed/corp1/600/600' },
  { id: '6', title: 'Custom Printed Tote Bags', category: 'Gifts', description: 'Organic cotton tote bags with unique designer prints.', imageSrc: 'https://picsum.photos/seed/gift1/600/600' },
  { id: '7', title: 'Neon Room Decor', category: 'Signage', description: 'Personalized neon signs for modern home offices.', imageSrc: 'https://picsum.photos/seed/sign2/600/600' },
  { id: '8', title: 'Kids Map of India Puzzle', category: 'Educational', description: 'Colorful state-wise wooden puzzle to teach geography.', imageSrc: 'https://picsum.photos/seed/edu2/600/600' },
];

const categories = ['All', 'Decor', 'Educational', 'Apparel', 'Gifts', 'Signage', 'Corporate'];

interface TrendingProject {
    id: string;
    title: string;
    category: string;
    description: string;
    imageSrc: string;
}

export const TrendingPage: React.FC = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [projects] = useState<TrendingProject[]>(MOCK_PROJECTS);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter(p => p.category === activeCategory);
  }, [activeCategory, projects]);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };
  
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <main>
        <section className="relative py-32 md:py-48 bg-gray-900 text-white text-center overflow-hidden">
            <motion.img 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ duration: 1.5 }}
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" 
              alt="Creative workspace" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-indigo-900/40 to-black/80"></div>
            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <motion.span 
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="inline-flex items-center px-4 py-1.5 mb-8 text-xs font-black tracking-widest uppercase bg-indigo-500 text-white rounded-full shadow-xl shadow-indigo-500/30"
                    >
                      <Sparkles className="w-3 h-3 mr-2" />
                      Hot & Fresh
                    </motion.span>
                    <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85]" style={{ textShadow: '0 5px 30px rgba(0,0,0,0.5)' }}>
                        Trending <br/><span className="text-indigo-400 italic">Now</span>
                    </h1>
                    <p className="mt-10 max-w-2xl mx-auto text-xl text-indigo-100/80 font-medium leading-relaxed">
                      Discover our most popular custom-made projects, fresh from the workshop.
                    </p>
                </motion.div>
            </div>
        </section>

        <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                  {...fadeInUp}
                  className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8"
                >
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-2 bg-indigo-600 rounded-full"></div>
                      <h2 className="text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Latest Creations</h2>
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center bg-white dark:bg-gray-800 p-2 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-6 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 active:scale-95 ${
                                    activeCategory === category
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                                        : 'bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </motion.div>
                
                <motion.div 
                  layout
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div 
                              key={project.id}
                              layout
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              whileHover={{ y: -10 }}
                              className="group bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl shadow-gray-200/50 dark:shadow-none overflow-hidden h-full flex flex-col border border-gray-100 dark:border-gray-700 transition-all duration-500"
                            >
                                <div 
                                  className="relative overflow-hidden aspect-square cursor-pointer"
                                  onClick={() => setSelectedImage(project.imageSrc)}
                                >
                                    <img 
                                      src={project.imageSrc} 
                                      alt={project.title} 
                                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Camera className="text-white w-8 h-8" />
                                    </div>
                                    <span className="absolute top-6 right-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-indigo-700 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">
                                      {project.category}
                                    </span>
                                </div>
                                <div className="p-10 flex flex-col flex-grow">
                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight">
                                      {project.title}
                                    </h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-8 flex-grow">
                                      {project.description}
                                    </p>
                                    <button 
                                      onClick={() => setIsDialogOpen(true)}
                                      className="text-indigo-600 dark:text-indigo-400 font-black text-xs uppercase tracking-widest flex items-center group/btn transition-all hover:gap-2"
                                    >
                                      Order Similar 
                                      <ArrowRight className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
                 
                <AnimatePresence>
                  {filteredProjects.length === 0 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="text-center py-32"
                      >
                          <div className="max-w-md mx-auto">
                            <Search className="w-20 h-20 text-gray-200 dark:text-gray-800 mx-auto mb-8" />
                            <p className="text-gray-400 dark:text-gray-600 text-xl font-bold uppercase tracking-tight">
                              No trending projects in this category yet.
                            </p>
                            <p className="mt-2 text-gray-500 dark:text-gray-500">We're working on something fresh!</p>
                          </div>
                      </motion.div>
                   )}
                </AnimatePresence>
            </div>
        </section>
        
        <section className="relative py-32 overflow-hidden">
            <div className="absolute inset-0 bg-indigo-600 dark:bg-indigo-900"></div>
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-indigo-500 dark:bg-indigo-800 rounded-full blur-[120px] opacity-40"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-blue-500 dark:bg-blue-800 rounded-full blur-[100px] opacity-30"></div>
            
            <div className="container mx-auto px-4 text-center relative z-10">
                <motion.div {...fadeInUp}>
                    <h2 className="text-4xl md:text-7xl font-black text-white mb-8 uppercase tracking-tighter leading-none">
                      Have an Idea? <br/><span className="text-indigo-200 italic">Let's Make It Trend.</span>
                    </h2>
                    <p className="mt-4 text-xl text-indigo-100 max-w-2xl mx-auto mb-12 font-medium">
                      Inspired by our work? We can create a one-of-a-kind piece just for you.
                    </p>
                    <button
                        onClick={() => setIsDialogOpen(true)}
                        className="px-12 py-6 text-xl font-black text-indigo-700 bg-white rounded-full shadow-2xl hover:bg-gray-50 transition-all transform hover:scale-105 active:scale-95 uppercase tracking-widest"
                    >
                        Get a Custom Quote
                    </button>
                </motion.div>
            </div>
        </section>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-10 h-10" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              alt="Gallery Preview"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <ContactDialog 
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        initialService="General Inquiry"
      />
    </div>
  );
};
