import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Lightbox } from './Lightbox';

const projectItems = [
  { imageSrc: 'https://picsum.photos/seed/coffeesign/500/500', caption: 'Custom Signboard for Coffee Shop' },
  { imageSrc: 'https://picsum.photos/seed/mugset/500/500', caption: 'Printed Mug Gift Set' },
  { imageSrc: 'https://picsum.photos/seed/weddingboard/500/500', caption: 'Wedding Name Board' },
  { imageSrc: 'https://picsum.photos/seed/decorframe/500/500', caption: 'Personalized Decor Frame' },
  { imageSrc: 'https://picsum.photos/seed/officelogo/500/500', caption: '3D Office Logo' },
  { imageSrc: 'https://picsum.photos/seed/birthdaygift/500/500', caption: 'Unique Birthday Gift' },
  { imageSrc: 'https://picsum.photos/seed/project7/500/500', caption: 'Family Photo on Acrylic Block' },
  { imageSrc: 'https://picsum.photos/seed/project8/500/500', caption: 'Custom T-Shirt Design' },
  { imageSrc: 'https://picsum.photos/seed/project9/500/500', caption: 'Intricate Metal Wall Art' },
  { imageSrc: 'https://picsum.photos/seed/project10/500/500', caption: 'Bespoke Wooden Jewelry Box' },
  { imageSrc: 'https://picsum.photos/seed/project11/500/500', caption: 'Event Trophies and Awards' },
  { imageSrc: 'https://picsum.photos/seed/project12/500/500', caption: 'Magnetic Photo Frames Collection' },
];

const INITIAL_ITEMS = 6;
const ITEMS_TO_LOAD = 6;

export const Gallery: React.FC = () => {
    const [visibleCount, setVisibleCount] = useState(INITIAL_ITEMS);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleLoadMore = () => {
        setVisibleCount(prevCount => prevCount + ITEMS_TO_LOAD);
    };

    const openLightbox = (index: number) => {
        setCurrentIndex(index);
        setLightboxOpen(true);
    };

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % projectItems.length);
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + projectItems.length) % projectItems.length);
    };

    const visibleProjects = projectItems.slice(0, visibleCount);

  return (
    <section id="gallery" className="py-20 bg-gray-50 dark:bg-gray-900 relative overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop" 
            alt="Modern fabrication and design studio" 
            className="w-full h-full object-cover opacity-20 dark:opacity-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gray-50/90 dark:bg-gray-900/95"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">Made with Love at Kria Tech</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">A glimpse into some of our favorite creations.</p>
        </motion.div>

        <div className="w-full overflow-hidden mb-16">
            <div className="flex animate-scroll">
                {[...projectItems, ...projectItems].map((item, index) => (
                    <motion.div 
                      key={`slide-${index}`} 
                      whileHover={{ scale: 1.05 }}
                      className="flex-shrink-0 w-40 h-40 mx-4 p-1 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-100 dark:border-gray-700"
                    >
                        <img 
                            src={item.imageSrc} 
                            alt={item.caption} 
                            className="w-full h-full object-cover rounded-md"
                            referrerPolicy="no-referrer"
                        />
                    </motion.div>
                ))}
            </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200">Project Image Gallery</h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((item, index) => (
              <motion.div 
                key={index}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => openLightbox(index)}
                className="group relative h-80 overflow-hidden rounded-2xl shadow-lg cursor-pointer bg-gray-200 dark:bg-gray-800"
              >
                <img 
                  src={item.imageSrc} 
                  alt={item.caption} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center p-6">
                  <p className="text-white text-lg font-semibold text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {visibleCount < projectItems.length && (
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLoadMore}
                    className="inline-block px-8 py-3 text-lg font-semibold text-white bg-indigo-600 dark:bg-indigo-500 rounded-xl shadow-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-all"
                >
                    Load More
                </motion.button>
            </motion.div>
        )}

        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          images={projectItems}
          currentIndex={currentIndex}
          onNext={nextImage}
          onPrev={prevImage}
        />
      </div>
    </section>
  );
};
