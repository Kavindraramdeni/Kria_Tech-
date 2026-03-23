import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Sparkles, ShieldCheck, Zap, Camera, ArrowRight, X } from 'lucide-react';
import { ContactDialog } from './ContactDialog';

const promoServices = [
    { title: "POP Displays", description: "Capture attention at checkout with custom wall-mounted, curved, or double-sided POP displays.", imageSrc: "https://picsum.photos/seed/pop-display/500/500" },
    { title: "Exhibition & Event Displays", description: "Make an impact at your next event with roll-up standees, LED display walls, and custom booths.", imageSrc: "https://picsum.photos/seed/event-display/500/500" },
    { title: "Retail Branding", description: "Enhance your store's look with custom window displays, product stands, and shelf branding.", imageSrc: "https://picsum.photos/seed/retail-branding-display/500/500" },
    { title: "Marketing Collaterals", description: "Professionally printed brochures, catalogues, business cards, and menus to support your sales.", imageSrc: "https://picsum.photos/seed/marketing-collateral/500/500" },
];

const benefits = [
    { title: 'Increase Brand Visibility', description: "Our eye-catching displays and materials ensure your brand gets noticed in any setting.", icon: <Sparkles size={32} /> },
    { title: 'Engage Your Audience', description: "From interactive event booths to tactile marketing collateral, we create engaging brand experiences.", icon: <Zap size={32} /> },
    { title: 'Drive Sales', description: "Strategically designed POP displays and promotional products encourage purchases and boost revenue.", icon: <ShieldCheck size={32} /> },
];

const galleryImages = [
  { src: 'https://picsum.photos/seed/expo-booth/500/500', alt: 'A fully branded exhibition booth' },
  { src: 'https://picsum.photos/seed/rollup-standee-design/500/500', alt: 'A vibrant roll-up standee' },
  { src: 'https://picsum.photos/seed/store-window-display/500/500', alt: 'An eye-catching retail window display' },
  { src: 'https://picsum.photos/seed/product-display-stand/500/500', alt: 'A custom product display stand in a store' },
  { src: 'https://picsum.photos/seed/corporate-brochures/500/500', alt: 'A set of professionally designed corporate brochures' },
  { src: 'https://picsum.photos/seed/led-video-wall/500/500', alt: 'A large LED video wall at an event' },
];

interface DisplayPromotionalPageProps {
    onNavigateBack: () => void;
}

export const DisplayPromotionalPage: React.FC<DisplayPromotionalPageProps> = ({ onNavigateBack }) => {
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
                src="https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=2070&auto=format&fit=crop" 
                alt="A modern exhibition hall with displays" 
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
                    <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">Display & <span className="text-indigo-500">Promo</span></h1>
                    <p className="mt-8 max-w-2xl mx-auto text-xl md:text-2xl text-gray-300 font-medium leading-relaxed">Eye-catching solutions for branding, exhibitions, and marketing promotions.</p>
                </motion.div>
            </div>
        </section>

        {/* Our Solutions Section */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900/30 transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Our <span className="text-indigo-600">Solutions</span></h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">From the sales floor to the trade show floor, we have your branding covered.</p>
                </motion.div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {promoServices.map((service, index) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            key={service.title}
                            className="group bg-white dark:bg-gray-900 rounded-3xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 flex flex-col"
                        >
                            <div className="relative overflow-hidden aspect-square">
                                <img 
                                    src={service.imageSrc} 
                                    alt={service.title} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3 tracking-tight">{service.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow leading-relaxed font-medium">{service.description}</p>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleOpenDialog(service.title)}
                                    className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 text-sm font-black text-white bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition-all uppercase tracking-widest"
                                >
                                    Inquire Now
                                    <ArrowRight size={16} />
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
        
        {/* Designed for Maximum Impact Section */}
        <section className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Maximum <span className="text-indigo-600">Impact</span></h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">We combine strategy and creativity to deliver products that perform.</p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {benefits.map((benefit, index) => (
                        <motion.div 
                            key={benefit.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="text-center p-10 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-indigo-500/30 transition-colors group"
                        >
                            <div className="flex items-center justify-center h-20 w-20 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 rounded-2xl mx-auto mb-8 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                {benefit.icon}
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">{benefit.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium">{benefit.description}</p>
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
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Project <span className="text-indigo-600">Showcase</span></h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 font-medium">See how we've helped other businesses stand out from the crowd.</p>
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
                    <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-8">Ready to Launch?</h2>
                    <p className="text-xl text-indigo-100 max-w-2xl mx-auto font-medium mb-12">Let's create promotional materials that get results. Contact us for a free quote on your project.</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleOpenDialog('Display & Promotional Products')}
                        className="inline-block px-12 py-6 text-xl font-black text-indigo-600 bg-white rounded-2xl shadow-2xl hover:bg-gray-50 transition-all uppercase tracking-widest"
                    >
                        Get a Quote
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
