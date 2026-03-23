import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Sparkles, ShieldCheck, Zap, Camera, ArrowRight, X, BookOpen, Puzzle, School } from 'lucide-react';
import { ContactDialog } from './ContactDialog';

const kidsProducts = [
    { title: "Educational Printables & Books", description: "Engaging workbooks, activity books, and DIY craft sheets to make learning fun at home or school.", imageSrc: "https://picsum.photos/seed/kids-printables/500/500" },
    { title: "Wooden & Acrylic Puzzles", description: "Durable and colorful puzzles, including alphabet, number, map, and custom name boards.", imageSrc: "https://picsum.photos/seed/kids-puzzles-wood/500/500" },
    { title: "School Branding & Products", description: "Custom classroom name plates, student certificates, badges, ID cards, and event boards.", imageSrc: "https://picsum.photos/seed/school-awards/500/500" },
    { title: "Classroom Décor & Posters", description: "Brighten up learning spaces with educational charts, rules boards, and motivational wall art.", imageSrc: "https://picsum.photos/seed/classroom-posters/500/500" },
];

const philosophyPoints = [
    { title: 'Sparks Creativity', description: "Our products are designed to ignite imagination and encourage open-ended, creative play.", icon: <Sparkles size={32} /> },
    { title: 'Supports Development', description: "From fine motor skills to problem-solving, our tools support key developmental milestones.", icon: <Zap size={32} /> },
    { title: 'Child-Safe Materials', description: "We prioritize safety by using non-toxic, durable materials perfect for little hands.", icon: <ShieldCheck size={32} /> },
];

const galleryImages = [
  { src: 'https://picsum.photos/seed/child-playing-puzzle/500/500', alt: 'A child happily solving a wooden alphabet puzzle' },
  { src: 'https://picsum.photos/seed/colorful-workbook/500/500', alt: 'A page from a vibrant kids activity book' },
  { src: 'https://picsum.photos/seed/decorated-classroom/500/500', alt: 'A classroom decorated with educational posters' },
  { src: 'https://picsum.photos/seed/custom-name-puzzle/500/500', alt: 'A personalized wooden name puzzle for a child' },
  { src: 'https://picsum.photos/seed/school-id-cards/500/500', alt: 'A set of colorful school ID cards' },
  { src: 'https://picsum.photos/seed/learning-chart-wall/500/500', alt: 'A learning chart on a classroom wall' },
];

interface EducationalKidsPageProps {
    onNavigateBack: () => void;
}

export const EducationalKidsPage: React.FC<EducationalKidsPageProps> = ({ onNavigateBack }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleOpenDialog = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <header className="bg-white/80 dark:bg-gray-950/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
                <motion.button 
                    whileHover={{ x: -5 }}
                    onClick={onNavigateBack} 
                    className="flex items-center gap-2 text-sm font-black text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase tracking-widest"
                >
                    <ArrowLeft size={20} />
                    Back
                </motion.button>
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleOpenDialog('General Inquiry')} 
                    className="px-6 py-3 rounded-2xl text-sm font-black text-white bg-orange-500 hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20 uppercase tracking-widest"
                >
                    Request a Quote
                </motion.button>
            </div>
        </div>
      </header>
      
      <main>
        {/* Hero Section */}
        <section className="relative py-32 md:py-48 bg-yellow-400 text-gray-900 text-center overflow-hidden">
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-orange-300 to-red-300"
            ></motion.div>
            <motion.img 
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.2 }}
                transition={{ duration: 1.5 }}
                src="https://images.unsplash.com/photo-1521714161819-15534968fc5f?q=80&w=2070&auto=format&fit=crop" 
                alt="Abstract colorful background" 
                className="absolute inset-0 w-full h-full object-cover" 
                referrerPolicy="no-referrer"
            />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">Learning <span className="text-orange-600">Fun</span></h1>
                    <p className="mt-8 max-w-2xl mx-auto text-xl md:text-2xl text-gray-800 font-medium leading-relaxed">Creative educational materials, puzzles, and printables for children and schools.</p>
                </motion.div>
            </div>
        </section>

        {/* Our Products Section */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900/30 transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Our <span className="text-orange-600">Products</span></h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">Spark curiosity and joy with our thoughtfully designed educational tools.</p>
                </motion.div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {kidsProducts.map((service, index) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            key={service.title}
                            className="group bg-white dark:bg-gray-900 rounded-3xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 flex flex-col"
                        >
                            <div className="relative overflow-hidden aspect-square">
                                <img 
                                    src={service.imageSrc} 
                                    alt={service.title} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3 tracking-tight">{service.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow leading-relaxed font-medium">{service.description}</p>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleOpenDialog(service.title)}
                                    className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 text-sm font-black text-white bg-orange-500 rounded-2xl hover:bg-orange-600 transition-all uppercase tracking-widest"
                                >
                                    Learn More
                                    <ArrowRight size={16} />
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
        
        {/* Our Learning Philosophy */}
        <section className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Learning <span className="text-orange-600">Philosophy</span></h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">How we turn bright ideas into delightful learning experiences.</p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {philosophyPoints.map((point, index) => (
                        <motion.div 
                            key={point.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="text-center p-10 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-orange-500/30 transition-colors group"
                        >
                            <div className="flex items-center justify-center h-20 w-20 bg-white dark:bg-gray-800 text-orange-600 dark:text-orange-400 rounded-2xl mx-auto mb-8 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                {point.icon}
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">{point.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium">{point.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
        
        {/* Gallery */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900/30 transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Fun in <span className="text-orange-600">Action</span></h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 font-medium">A gallery of our educational products bringing smiles to little faces.</p>
                </motion.div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {galleryImages.map((img, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            onClick={() => setSelectedImage(img.src)}
                            className="relative overflow-hidden rounded-3xl shadow-lg aspect-square cursor-pointer group"
                        >
                            <img 
                                src={img.src} 
                                alt={img.alt} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-orange-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <div className="bg-white p-4 rounded-full text-orange-600 shadow-xl">
                                    <Camera size={24} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
        
        {/* CTA Section */}
        <section className="bg-green-500 py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-8">Custom Learning Product?</h2>
                    <p className="text-xl text-green-100 max-w-2xl mx-auto font-medium mb-12">Have an idea for a custom puzzle, book, or classroom tool? Let's make it happen. Inquire for personal or school orders today!</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleOpenDialog('Educational & Kids Learning Products')}
                        className="inline-block px-12 py-6 text-xl font-black text-green-600 bg-white rounded-2xl shadow-2xl hover:bg-gray-50 transition-all uppercase tracking-widest"
                    >
                        Inquire for School Orders
                    </motion.button>
                </motion.div>
            </div>
        </section>
      </main>

      {/* Image Lightbox */}
      <AnimatePresence>
        {selectedImage && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedImage(null)}
                className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            >
                <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
                    <X size={40} />
                </button>
                <motion.img
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    src={selectedImage}
                    className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                    referrerPolicy="no-referrer"
                />
            </motion.div>
        )}
      </AnimatePresence>

      <ContactDialog 
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        initialService={selectedService}
      />
    </div>
  );
};
;