import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Signage Solutions',
    description: 'Professional indoor & outdoor signage for businesses, industries, and events.',
    imageSrc: 'https://images.unsplash.com/photo-1542941292-1e9058d8e354?q=80&w=1974&auto=format&fit=crop',
    pageKey: 'custom-signs',
  },
  {
    title: 'Display & Promotional Products',
    description: 'Eye-catching solutions for branding, exhibitions, and marketing promotions.',
    imageSrc: 'https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=2070&auto=format&fit=crop',
    pageKey: 'display-promotional',
  },
  {
    title: 'Custom Printing & Personalized Gifts',
    description: 'Personalized printing and creative gifts for corporate, personal, and retail needs.',
    imageSrc: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?q=80&w=2070&auto=format&fit=crop',
    pageKey: 'personalized-gifts',
  },
  {
    title: 'Educational & Kids Learning (KRIA KIDS)',
    description: 'Creative educational materials, puzzles, and printables for children and schools.',
    imageSrc: 'https://images.unsplash.com/photo-1596439451336-7785e607b1a2?q=80&w=1974&auto=format&fit=crop',
    pageKey: 'educational-kids',
  },
];

interface WhatWeDoProps {
    onNavigate: (page: string, anchor?: string) => void;
}

export const WhatWeDo: React.FC<WhatWeDoProps> = ({ onNavigate }) => {
  const handleCardClick = (e: React.MouseEvent, pageKey: string) => {
      e.preventDefault();
      onNavigate(pageKey);
  };

  return (
    <section id="services" className="py-24 bg-white dark:bg-gray-950 text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 -left-1/4 w-1/2 h-full bg-indigo-500/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 -right-1/4 w-1/2 h-full bg-purple-500/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
           <h2 className="text-4xl md:text-6xl font-black leading-tight tracking-tighter uppercase text-gray-900 dark:text-white">
              What We Do
           </h2>
           <p className="mt-6 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
              We are a one-stop studio for custom fabrication. Explore our core services below.
           </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full min-h-[600px]">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={(e) => handleCardClick(e, service.pageKey)}
              className="group relative overflow-hidden rounded-3xl cursor-pointer bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-white/5"
            >
              <img 
                src={service.imageSrc} 
                alt={service.title} 
                className="w-full h-full object-cover opacity-80 dark:opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-indigo-400 transition-colors">{service.title}</h3>
                  <p className="text-gray-200 text-sm leading-relaxed mb-6 transform group-hover:translate-y-0 translate-y-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm uppercase tracking-widest">
                    View More <ArrowRight size={16} className="transform group-hover:translate-x-2 transition-transform" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
