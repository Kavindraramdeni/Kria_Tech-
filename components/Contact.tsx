import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MessageSquare, Clock, Send, Sparkles } from 'lucide-react';

const services = [
  'General Inquiry',
  'Free Consultation',
  'Signage Solutions',
  'Display & Promotional Products',
  'Personalized Gifts & Apparel',
  'Educational & Kids Learning Products',
  'Acrylic Sign Board',
  'Back GLOW',
  '3D Acrylic',
  '2D Acrylic',
  'LED & Neon Signages',
  'ACP Signages',
  'Industrial & Safety Signage',
  'POP (Point-of-Purchase) Displays',
  'Exhibition & Event Displays',
  'Retail Branding',
  'Marketing Collaterals',
  'Custom T-Shirt Printing',
  'Corporate Branding',
  'Sublimation Gifts',
  'Photo & Canvas Printing',
  'Event & Personal Gifts',
  'Educational Printables & Books',
  'Wooden & Acrylic Puzzles',
  'School Branding & Products',
  'Classroom Décor & Posters',
  'Other'
];

export const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
          alt="Creative team collaborating on a project" 
          className="w-full h-full object-cover opacity-10 dark:opacity-20" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-transparent to-gray-50 dark:from-gray-950 dark:via-transparent dark:to-gray-950"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">
            Get a <span className="text-indigo-600">Quote</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
            Ready to bring your vision to life? Fill out the form below and our experts will get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="bg-white dark:bg-gray-900 p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Name *</label>
                    <input 
                      type="text" 
                      name="name" 
                      id="name" 
                      required 
                      placeholder="Your full name" 
                      className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-indigo-500 dark:focus:border-indigo-500 text-gray-900 dark:text-white rounded-2xl py-4 px-6 transition-all outline-none font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Phone *</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      id="phone" 
                      required 
                      placeholder="Your phone number" 
                      className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-indigo-500 dark:focus:border-indigo-500 text-gray-900 dark:text-white rounded-2xl py-4 px-6 transition-all outline-none font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Email *</label>
                  <input 
                    type="email" 
                    name="email" 
                    id="email" 
                    required 
                    placeholder="your.email@example.com" 
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-indigo-500 dark:focus:border-indigo-500 text-gray-900 dark:text-white rounded-2xl py-4 px-6 transition-all outline-none font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Service Required</label>
                  <select 
                    name="service" 
                    id="service" 
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-indigo-500 dark:focus:border-indigo-500 text-gray-900 dark:text-white rounded-2xl py-4 px-6 transition-all outline-none font-medium appearance-none"
                  >
                    <option value="">Select a service</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="details" className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Project Details *</label>
                  <textarea 
                    name="details" 
                    id="details" 
                    rows={4} 
                    required 
                    placeholder="Describe your project requirements, materials, dimensions, quantity, etc." 
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-indigo-500 dark:focus:border-indigo-500 text-gray-900 dark:text-white rounded-2xl py-4 px-6 transition-all outline-none font-medium resize-none"
                  ></textarea>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit" 
                  className="w-full bg-indigo-600 text-white font-black py-5 px-8 rounded-2xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-500/20"
                >
                    <Send size={20} />
                    Send Quote Request
                </motion.button>
              </form>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="bg-white dark:bg-gray-900 p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-8 tracking-tight">Direct Contact</h3>
              <div className="space-y-6">
                <motion.a 
                  whileHover={{ x: 10 }}
                  href="tel:+911234567890" 
                  className="flex items-center gap-6 group"
                >
                  <div className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 p-4 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Phone</h4>
                    <p className="text-lg font-black text-gray-900 dark:text-white">+91 12345 67890</p>
                  </div>
                </motion.a>
                <motion.a 
                  whileHover={{ x: 10 }}
                  href="mailto:contact@kriatech.com" 
                  className="flex items-center gap-6 group"
                >
                  <div className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 p-4 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Email</h4>
                    <p className="text-lg font-black text-gray-900 dark:text-white">contact@kriatech.com</p>
                  </div>
                </motion.a>
                <motion.a 
                  whileHover={{ x: 10 }}
                  href="https://wa.me/911234567890" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-6 group"
                >
                  <div className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 p-4 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">WhatsApp</h4>
                    <p className="text-lg font-black text-gray-900 dark:text-white">Quick Quotes & Support</p>
                  </div>
                </motion.a>
              </div>
            </div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-indigo-600 p-10 rounded-3xl shadow-2xl shadow-indigo-500/30 text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Sparkles size={120} />
              </div>
              <div className="relative z-10">
                <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                  <Clock size={32} />
                </div>
                <h3 className="text-3xl font-black mb-4 tracking-tight">24-Hour Quote Promise</h3>
                <p className="text-indigo-100 text-lg leading-relaxed font-medium">
                  Send us your drawings and specifications, and get a detailed quote within 24 hours. Guaranteed.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
;