import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag } from 'lucide-react';

const navLinks = [
  { href: 'trending', label: 'Trending', type: 'page' },
  { href: 'main', label: 'Home', type: 'page' },
  { href: 'main', anchor: '#services', label: 'What We Do', type: 'anchor' },
  { href: 'main', anchor: '#products', label: 'Products', type: 'anchor' },
  { href: 'main', anchor: '#gallery', label: 'Gallery', type: 'anchor' },
  { href: 'main', anchor: '#contact', label: 'Contact', type: 'anchor' },
];

const Logo: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => (
    <button 
      onClick={() => onNavigate('main')} 
      className="text-2xl font-black text-gray-900 dark:text-white group flex items-center gap-2"
    >
      <span className="bg-indigo-600 text-white px-3 py-1 rounded-[45%_55%_50%_50%/50%_50%_45%_55%] transform -rotate-3 group-hover:rotate-0 transition-transform">K</span>
      <span className="tracking-tighter">ria<span className="text-indigo-600 dark:text-indigo-400">Tech</span></span>
    </button>
);

interface HeaderProps {
    onNavigate: (page: string, anchor?: string) => void;
    currentPage: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const headerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent, link: typeof navLinks[0]) => {
        e.preventDefault();
        if (link.type === 'page') {
            onNavigate(link.href);
        } else if (link.type === 'anchor') {
            onNavigate(link.href, link.anchor);
        }
        setIsOpen(false);
    };
    
    const handleOrderNowClick = (e: React.MouseEvent) => {
        e.preventDefault();
        onNavigate('main', '#contact');
        setIsOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

  return (
    <header 
        ref={headerRef} 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            scrolled 
            ? 'bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl shadow-lg py-2 border-b border-gray-200/50 dark:border-gray-800/50' 
            : 'bg-transparent py-6'
        }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Logo onNavigate={onNavigate} />
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = (link.type === 'page' && currentPage === link.href) || 
                                 (link.href === 'main' && currentPage === 'main' && !link.anchor);

                return (
                  <motion.button
                    key={link.label}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-indigo-600 dark:hover:text-indigo-400'
                    }`}
                  >
                    {link.label}
                  </motion.button>
                );
              })}
            </div>
          </div>
          <div className="hidden md:block">
             <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOrderNowClick} 
                className="ml-4 px-6 py-3 rounded-xl text-sm font-black text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none flex items-center gap-2"
            >
                <ShoppingBag size={18} />
                Order Now
            </motion.button>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-white dark:bg-gray-900 inline-flex items-center justify-center p-3 rounded-2xl text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 shadow-md border border-gray-100 dark:border-gray-800 focus:outline-none transition-all"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 shadow-2xl overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => handleNavClick(e, link)}
                  className="w-full text-left text-gray-800 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-700 dark:hover:text-indigo-400 block px-4 py-4 rounded-2xl text-lg font-bold transition-all"
                >
                  {link.label}
                </motion.button>
              ))}
               <motion.button 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  onClick={handleOrderNowClick} 
                  className="mt-6 w-full text-center px-6 py-5 rounded-2xl text-lg font-black text-white bg-indigo-600 hover:bg-indigo-700 shadow-xl flex items-center justify-center gap-3"
              >
                  <ShoppingBag size={22} />
                  Order Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
