import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Sparkles, ShieldCheck, Zap, Camera, ArrowRight, X } from 'lucide-react';
import { ContactDialog } from './ContactDialog';

const signTypes = [
    { title: "Acrylic Sign Board", description: "High-quality, front-lit acrylic sign boards for vibrant and clear branding.", imageSrc: "https://picsum.photos/seed/aceylic-glow-sign-board/500/400" },
    { title: "Back GLOW", description: "Elegant and sophisticated signs with a subtle back glow effect for a premium look.", imageSrc: "https://picsum.photos/seed/acrylic back glow/500/400" },
    { title: "3D Acrylic", description: "Make your brand pop with custom-cut 3D acrylic letters and logos.", imageSrc: "https://picsum.photos/seed/3d-Acrylic/500/400" },
    { title: "2D Acrylic", description: "Sleek and professional 2D acrylic letters with integrated LED lighting.", imageSrc: "https://picsum.photos/seed/2D-Letters-LED/500/400" },
    { title: "Neon Signages", description: "Bright, eye-catching neon signs for a retro or modern look.", imageSrc: "https://picsum.photos/seed/Neon Signages/500/400" },
    { title: "ACP Signages", description: "Lightweight yet sturdy Aluminium Composite Panel signs for versatile use.", imageSrc: "https://picsum.photos/seed/ACP Signages/500/400" },
    { title: "LED Sign Boards", description: "Energy-efficient and highly visible LED boards for dynamic advertising.", imageSrc: "https://picsum.photos/seed/LED Sign Boards/500/400" },
    { title: "3D Sign Boards", description: "Dimensional 3D signs that add depth and impact to your branding.", imageSrc: "https://picsum.photos/seed/3D Sign Boards/500/400" },
    { title: "Glow Sign Board", description: "Backlit glow signs that stand out, day or night.", imageSrc: "https://picsum.photos/seed/Glow Sign Board/500/400" },
    { title: "Outdoor Signages", description: "Weather-resistant outdoor signs built to last and grab attention.", imageSrc: "https://picsum.photos/seed/Outdoor Signages/500/400" },
    { title: "Digital Signages", description: "Modern digital displays for dynamic content and interactive messaging.", imageSrc: "https://picsum.photos/seed/Digital Signages/500/400" },
    { title: "Safety and Road Signages", description: "Clear and compliant safety and road signs for public and private spaces.", imageSrc: "https://picsum.photos/seed/Safety and Road Signages/500/400" },
];

const features = [
    { title: 'Premium Materials', description: 'We source the best acrylics, metals, and LEDs to ensure your sign is vibrant and long-lasting.', icon: <Sparkles size={32} /> },
    { title: 'Advanced Fabrication', description: 'Our workshop is equipped with state-of-the-art laser cutters and CNC machines for flawless results.', icon: <Zap size={32} /> },
    { title: 'Durable Finishes', description: 'Every sign is treated with weather-resistant coatings to withstand the elements and maintain its brilliance.', icon: <ShieldCheck size={32} /> },
];

const galleryImages = [
  { src: 'https://picsum.photos/seed/coffeesign/500/500', alt: 'Custom Signboard for Coffee Shop' },
  { src: 'https://picsum.photos/seed/officelogo/500/500', alt: '3D Office Logo' },
  { src: 'https://picsum.photos/seed/weddingboard/500/500', alt: 'Wedding Name Board' },
  { src: 'https://picsum.photos/seed/indoorsign/500/500', alt: 'Indoor business signage' },
  { src: 'https://picsum.photos/seed/neonsign/500/500', alt: 'Custom neon sign' },
  { src: 'https://picsum.photos/seed/shopsign/500/500', alt: 'Modern shop front sign' },
];

interface CustomSignsPageProps {
    onNavigateBack: () => void;
}

const INITIAL_SIGN_COUNT = 4;
const SIGNS_TO_LOAD = 4;

export const CustomSignsPage: React.FC<CustomSignsPageProps> = ({ onNavigateBack }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedSign, setSelectedSign] = useState('');
  const [visibleSignCount, setVisibleSignCount] = useState(INITIAL_SIGN_COUNT);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleOpenDialog = (signTitle: string) => {
    setSelectedSign(signTitle);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };
  
  const handleLoadMore = () => {
    setVisibleSignCount(prevCount => prevCount + SIGNS_TO_LOAD);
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
                    className="px-6 py-3 rounded-2xl text-sm font-black text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20 uppercase tracking-widest"
                >
                    Request a Quote
                </motion.button>
            </div>
        </div>
      </header>
      
      <main>
        {/* Hero Section */}
        <section className="relative py-32 md:py-48 bg-gray-950 text-white text-center overflow-hidden">
            <motion.img 
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.3 }}
                transition={{ duration: 1.5 }}
                src="https://images.unsplash.com/photo-1618494954752-5a021053b4b8?q=80&w=1974&auto=format&fit=crop" 
                alt="Laser cutter in a workshop" 
                className="absolute inset-0 w-full h-full object-cover" 
                referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/70 to-transparent"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">Custom <span className="text-indigo-500">Signs</span></h1>
                    <p className="mt-8 max-w-2xl mx-auto text-xl md:text-2xl text-gray-300 font-medium leading-relaxed">Bringing your brand to life with high-quality, precision-crafted signage solutions.</p>
                </motion.div>
            </div>
        </section>

        {/* Types of Signs */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900/30 transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Our <span className="text-indigo-600">Expertise</span></h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">From illuminated signs to elegant 3D logos, we have a solution for every need.</p>
                </motion.div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <AnimatePresence mode="popLayout">
                        {signTypes.slice(0, visibleSignCount).map((sign, index) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, delay: (index % SIGNS_TO_LOAD) * 0.1 }}
                                key={sign.title}
                                className="group bg-white dark:bg-gray-900 rounded-3xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 flex flex-col"
                            >
                                <div className="relative overflow-hidden aspect-[4/3]">
                                    <img 
                                        src={sign.imageSrc} 
                                        alt={sign.title} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        referrerPolicy="no-referrer"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                                <div className="p-8 flex flex-col flex-grow">
                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3 tracking-tight">{sign.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow leading-relaxed font-medium">{sign.description}</p>
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleOpenDialog(sign.title)}
                                        className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 text-sm font-black text-white bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition-all uppercase tracking-widest"
                                    >
                                        Inquire Now
                                        <ArrowRight size={16} />
                                    </motion.button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
                
                {visibleSignCount < signTypes.length && (
                    <div className="text-center mt-16">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleLoadMore}
                            className="inline-block px-10 py-5 text-lg font-black text-white bg-gray-900 dark:bg-indigo-600 rounded-2xl shadow-xl hover:bg-gray-800 dark:hover:bg-indigo-700 transition-all uppercase tracking-widest"
                        >
                            Load More Signs
                        </motion.button>
                    </div>
                )}
            </div>
        </section>
        
        {/* Built with Quality Section */}
        <section className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Built with <span className="text-indigo-600">Precision</span></h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">We combine the best materials with expert craftsmanship to create signs that last.</p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <motion.div 
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="text-center p-10 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-indigo-500/30 transition-colors group"
                        >
                            <div className="flex items-center justify-center h-20 w-20 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 rounded-2xl mx-auto mb-8 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">{feature.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium">{feature.description}</p>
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
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Signage <span className="text-indigo-600">Gallery</span></h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 font-medium">See the quality and craftsmanship in our past projects.</p>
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
                            <div className="absolute inset-0 bg-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <div className="bg-white p-4 rounded-full text-indigo-600 shadow-xl">
                                    <Camera size={24} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
        
        {/* CTA Section */}
        <section className="bg-indigo-600 py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-8">Have a Signage Project?</h2>
                    <p className="text-xl text-indigo-100 max-w-2xl mx-auto font-medium mb-12">Let's discuss your idea and we'll provide a free, no-obligation quote within 24 hours.</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleOpenDialog('Free Consultation')}
                        className="inline-block px-12 py-6 text-xl font-black text-indigo-600 bg-white rounded-2xl shadow-2xl hover:bg-gray-50 transition-all uppercase tracking-widest"
                    >
                        Get Free Consultation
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
        initialService={selectedSign}
      />
    </div>
  );
};
