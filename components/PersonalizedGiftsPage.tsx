import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Gift, Heart, Briefcase, Camera, X, Sparkles, ShoppingBag, Image as ImageIcon } from 'lucide-react';
import { ContactDialog } from './ContactDialog';

const giftServices = [
    { title: "Custom T-Shirt Printing", description: "High-quality prints for your brand, event, or personal style. Includes hoodies, caps, and more.", imageSrc: "https://picsum.photos/seed/corporate-tshirt/500/500", icon: <ShoppingBag className="w-6 h-6" /> },
    { title: "Corporate Branding", description: "Elevate your brand with custom awards, mementos, office stationery, and logo merchandise.", imageSrc: "https://picsum.photos/seed/custom-award/500/500", icon: <Briefcase className="w-6 h-6" /> },
    { title: "Sublimation Gifts", description: "Vibrant, full-color printing on mugs, bottles, keychains, cushions, and mousepads.", imageSrc: "https://picsum.photos/seed/custom-mugs/500/500", icon: <Gift className="w-6 h-6" /> },
    { title: "Photo & Canvas Printing", description: "Turn memories into art with high-quality canvas prints and stunning reverse-printed acrylic frames.", imageSrc: "https://picsum.photos/seed/canvas-print/500/500", icon: <ImageIcon className="w-6 h-6" /> },
];

const occasions = [
    { title: 'Corporate Gifting', description: "Impress clients and reward employees with branded merchandise, awards, and stationery.", icon: <Briefcase className="w-8 h-8" /> },
    { title: 'Personal Celebrations', description: "Create one-of-a-kind gifts for birthdays, anniversaries, and holidays that they'll never forget.", icon: <Heart className="w-8 h-8" /> },
    { title: 'Weddings & Events', description: "From custom wedding decor to personalized party favors, add a special touch to your big day.", icon: <Sparkles className="w-8 h-8" /> },
];

const galleryImages = [
  { src: 'https://picsum.photos/seed/team-shirts/500/500', alt: 'Custom T-shirts for a corporate team' },
  { src: 'https://picsum.photos/seed/engraved-award/500/500', alt: 'An elegant engraved corporate award' },
  { src: 'https://picsum.photos/seed/family-mug/500/500', alt: 'A personalized family photo mug' },
  { src: 'https://picsum.photos/seed/wedding-canvas/500/500', alt: 'A beautiful wedding photo printed on canvas' },
  { src: 'https://picsum.photos/seed/company-polo/500/500', alt: 'Polo shirts with embroidered company logo' },
  { src: 'https://picsum.photos/seed/custom-keychain/500/500', alt: 'Custom branded keychains' },
];

interface PersonalizedGiftsPageProps {
    onNavigateBack: () => void;
}

export const PersonalizedGiftsPage: React.FC<PersonalizedGiftsPageProps> = ({ onNavigateBack }) => {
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
      <header className="bg-white/80 dark:bg-gray-950/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex-shrink-0"
                >
                    <button 
                      onClick={onNavigateBack} 
                      className="flex items-center text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group"
                    >
                        <ArrowLeft className="h-5 w-5 mr-1 transform group-hover:-translate-x-1 transition-transform" />
                        Back
                    </button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                     <button 
                        onClick={() => handleOpenDialog('General Inquiry')} 
                        className="px-4 py-2 rounded-full text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg shadow-indigo-500/25"
                      >
                        Request a Quote
                    </button>
                </motion.div>
            </div>
        </div>
      </header>
      
      <main>
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 bg-gray-900 text-white text-center overflow-hidden">
            <motion.img 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ duration: 1.5 }}
              src="https://images.unsplash.com/photo-1599999499821-0a6316b20a3f?q=80&w=2070&auto=format&fit=crop" 
              alt="A collection of personalized gift items" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/70 to-transparent"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
                      Gifts as <span className="text-indigo-400">Unique</span> as They Are
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
                      Personalized printing and creative gifts for corporate, personal, and retail needs.
                    </p>
                </motion.div>
            </div>
        </section>

        {/* Types of Services */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                  {...fadeInUp}
                  className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white">What We Personalize</h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">From single custom items to large corporate orders, we handle it all with care.</p>
                </motion.div>
                
                <motion.div 
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {giftServices.map((service) => (
                        <motion.div 
                          key={service.title}
                          variants={fadeInUp}
                          whileHover={{ y: -10 }}
                          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none overflow-hidden h-full flex flex-col border border-gray-100 dark:border-gray-700"
                        >
                            <div className="relative h-56 overflow-hidden group">
                                <img 
                                  src={service.imageSrc} 
                                  alt={service.title} 
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 p-2 rounded-lg backdrop-blur-sm shadow-lg">
                                    {service.icon}
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow leading-relaxed">{service.description}</p>
                                <button
                                    onClick={() => handleOpenDialog(service.title)}
                                    className="w-full py-3 text-sm font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25 active:scale-95"
                                >
                                    Get a Quote
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
        
        {/* Perfect for Every Occasion Section */}
        <section className="py-24 bg-white dark:bg-gray-950">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                  {...fadeInUp}
                  className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white">Perfect for Every Occasion</h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Discover the perfect personalized touch for any event or milestone.</p>
                </motion.div>
                
                <motion.div 
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-10"
                >
                    {occasions.map((occasion) => (
                        <motion.div 
                          key={occasion.title}
                          variants={fadeInUp}
                          className="text-center p-10 bg-gray-50 dark:bg-gray-900/30 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-indigo-200 dark:hover:border-indigo-900 transition-colors group"
                        >
                            <div className="flex items-center justify-center h-20 w-20 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-2xl mx-auto mb-6 transform group-hover:rotate-6 transition-transform">
                                {occasion.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{occasion.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{occasion.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
        
        {/* Gallery */}
        <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <motion.div 
                  {...fadeInUp}
                  className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white">Inspiration Gallery</h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">See what others have created with our custom printing services.</p>
                </motion.div>
                
                <motion.div 
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 md:grid-cols-3 gap-6"
                >
                    {galleryImages.map((img, index) => (
                        <motion.div 
                          key={index}
                          variants={fadeInUp}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setSelectedImage(img.src)}
                          className="relative overflow-hidden rounded-2xl shadow-lg aspect-square cursor-pointer group"
                        >
                            <img 
                              src={img.src} 
                              alt={img.alt} 
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Camera className="text-white w-8 h-8" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-indigo-700 dark:bg-indigo-900"></div>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.1 }}
              className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"
            ></motion.div>
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div {...fadeInUp}>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Have a Gift Idea?</h2>
                    <p className="mt-4 text-xl text-indigo-100 max-w-2xl mx-auto leading-relaxed">
                      Let's create something memorable together. Get a free, no-obligation quote for your custom gift today.
                    </p>
                    <div className="mt-10">
                        <button
                            onClick={() => handleOpenDialog('Personalized Gifts & Apparel')}
                            className="px-10 py-4 text-lg font-bold text-indigo-700 bg-white rounded-full shadow-2xl hover:bg-gray-50 transition-all transform hover:scale-105 active:scale-95"
                        >
                            Request a Quote
                        </button>
                    </div>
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
        onClose={handleCloseDialog}
        initialService={selectedService}
      />
    </div>
  );
};
