import React, { FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, User, Phone, Mail, FileText, ChevronDown, Sparkles } from 'lucide-react';

interface ContactDialogProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

const services = [
  // General
  'General Inquiry',
  'Free Consultation',

  // Main Categories from WhatWeDo
  'Signage Solutions',
  'Display & Promotional Products',
  'Personalized Gifts & Apparel',
  'Educational & Kids Learning Products',

  // --- SIGNAGE ---
  'Acrylic Sign Board',
  'Back GLOW',
  '3D Acrylic',
  '2D Acrylic',
  'LED & Neon Signages',
  'ACP Signages',
  'Industrial & Safety Signage',

  // --- DISPLAY ---
  'POP (Point-of-Purchase) Displays',
  'Exhibition & Event Displays',
  'Retail Branding',
  'Marketing Collaterals',

  // --- GIFTS ---
  'Custom T-Shirt Printing',
  'Corporate Branding',
  'Sublimation Gifts',
  'Photo & Canvas Printing',
  'Event & Personal Gifts',

  // --- EDUCATIONAL ---
  'Educational Printables & Books',
  'Wooden & Acrylic Puzzles',
  'School Branding & Products',
  'Classroom Décor & Posters',

  // Other
  'Other'
];

export const ContactDialog: React.FC<ContactDialogProps> = ({ isOpen, onClose, initialService }) => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here.
    console.log('Form submitted!');
    onClose(); // Close dialog after submission
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl w-full max-w-lg p-8 md:p-10 relative z-10 border border-gray-100 dark:border-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
              aria-label="Close dialog"
            >
              <X size={24} />
            </button>

            <div className="mb-8">
              <h2 className="text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Request a quote</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">Tell us about your project and we'll get back to you shortly.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="dialog-name" className="flex items-center text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
                    <User size={14} className="mr-2" />
                    Name *
                  </label>
                  <input 
                    type="text" 
                    name="name" 
                    id="dialog-name" 
                    required 
                    placeholder="Your full name" 
                    className="w-full bg-gray-50 dark:bg-gray-800 border-none text-gray-900 dark:text-white rounded-2xl py-4 px-5 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="dialog-phone" className="flex items-center text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
                    <Phone size={14} className="mr-2" />
                    Phone *
                  </label>
                  <input 
                    type="tel" 
                    name="phone" 
                    id="dialog-phone" 
                    required 
                    placeholder="Your phone number" 
                    className="w-full bg-gray-50 dark:bg-gray-800 border-none text-gray-900 dark:text-white rounded-2xl py-4 px-5 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="dialog-email" className="flex items-center text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  <Mail size={14} className="mr-2" />
                  Email *
                </label>
                <input 
                  type="email" 
                  name="email" 
                  id="dialog-email" 
                  required 
                  placeholder="your.email@example.com" 
                  className="w-full bg-gray-50 dark:bg-gray-800 border-none text-gray-900 dark:text-white rounded-2xl py-4 px-5 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="dialog-service" className="flex items-center text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  <Sparkles size={14} className="mr-2" />
                  Service Required
                </label>
                <div className="relative">
                  <select 
                    name="service" 
                    id="dialog-service" 
                    defaultValue={initialService || ""} 
                    className="w-full bg-gray-50 dark:bg-gray-800 border-none text-gray-900 dark:text-white rounded-2xl py-4 px-5 focus:ring-2 focus:ring-indigo-500 transition-all outline-none appearance-none"
                  >
                    <option value="">Select a service</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="dialog-details" className="flex items-center text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  <FileText size={14} className="mr-2" />
                  Project Details *
                </label>
                <textarea 
                  name="details" 
                  id="dialog-details" 
                  rows={4} 
                  required 
                  placeholder="Describe your project requirements, materials, dimensions, quantity, etc." 
                  className="w-full bg-gray-50 dark:bg-gray-800 border-none text-gray-900 dark:text-white rounded-2xl py-4 px-5 focus:ring-2 focus:ring-indigo-500 transition-all outline-none resize-none"
                ></textarea>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full bg-indigo-600 text-white font-black py-5 px-4 rounded-2xl hover:bg-indigo-700 transition-all flex items-center justify-center space-x-3 shadow-xl shadow-indigo-500/25 uppercase tracking-widest text-sm"
              >
                <Send size={18} />
                <span>Send Quote Request</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
;