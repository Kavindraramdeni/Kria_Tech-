import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Target, Users } from 'lucide-react';

const images = [
    { src: 'https://images.unsplash.com/photo-1555949963-ff98c8726514?q=80&w=2070&auto=format&fit=crop', alt: 'Warehouse with materials and equipment' },
    { src: 'https://images.unsplash.com/photo-1618494954752-5a021053b4b8?q=80&w=1974&auto=format&fit=crop', alt: 'CO2 Laser cutting machine in action' },
    { src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop', alt: 'Behind the scenes setup of a creative project' }
];

export const AboutUs: React.FC = () => {
    return (
        <section id="about-us" className="py-24 bg-white dark:bg-gray-950 overflow-hidden transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    
                    {/* --- Text Content --- */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-bold uppercase tracking-widest">
                            <Sparkles size={16} />
                            Our Journey
                        </div>
                        
                        <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white leading-none uppercase tracking-tighter">
                            We are <span className="text-indigo-600">Kria Tech</span>
                        </h2>
                        
                        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                            A creative manufacturing studio turning ideas into reality. Based in Hyderabad, our in-house team delivers fast, high-quality custom products for individuals, events, and businesses.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl text-indigo-600 dark:text-indigo-400">
                                    <Target size={24} />
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-900 dark:text-white uppercase text-sm tracking-wider">Precision</h4>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm">State-of-the-art laser technology.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl text-indigo-600 dark:text-indigo-400">
                                    <Users size={24} />
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-900 dark:text-white uppercase text-sm tracking-wider">Expert Team</h4>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm">Dedicated creative professionals.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* --- Image Collage --- */}
                    <div className="relative h-[500px] lg:h-[600px]">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="absolute w-2/3 h-2/3 top-0 left-0 z-20"
                        >
                            <img 
                                src={images[1].src} 
                                alt={images[1].alt} 
                                className="rounded-3xl shadow-2xl w-full h-full object-cover border-8 border-white dark:border-gray-900" 
                                referrerPolicy="no-referrer"
                            />
                        </motion.div>
                        
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 3 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="absolute w-1/2 h-1/2 top-1/4 right-0 z-10"
                        >
                             <img 
                                src={images[0].src} 
                                alt={images[0].alt} 
                                className="rounded-3xl shadow-2xl w-full h-full object-cover border-8 border-white dark:border-gray-900" 
                                referrerPolicy="no-referrer"
                            />
                        </motion.div>
                        
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8, rotate: 15 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="absolute w-1/2 h-1/2 bottom-0 left-1/4 z-30"
                        >
                             <img 
                                src={images[2].src} 
                                alt={images[2].alt} 
                                className="rounded-3xl shadow-2xl w-full h-full object-cover border-8 border-white dark:border-gray-900" 
                                referrerPolicy="no-referrer"
                            />
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};
