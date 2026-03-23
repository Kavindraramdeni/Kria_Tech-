import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Youtube, Phone, Mail, ArrowRight, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string, anchor?: string) => void;
}

const Logo = () => (
    <div className="flex items-center space-x-4">
        <div className="bg-indigo-600 text-white font-black text-xl w-14 h-14 flex items-center justify-center rounded-2xl shadow-lg shadow-indigo-500/20">
            KT
        </div>
        <div>
            <h2 className="text-2xl font-black text-white tracking-tighter uppercase">Kria<span className="text-indigo-500">Tech</span></h2>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Creative Fabrication</p>
        </div>
    </div>
);

const SocialIcon: React.FC<{ href: string; label: string; icon: React.ReactNode }> = ({ href, label, icon }) => (
    <motion.a 
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        href={href} 
        className="w-12 h-12 flex items-center justify-center rounded-2xl bg-gray-800 text-gray-400 hover:bg-indigo-600 hover:text-white transition-all duration-300 border border-white/5 shadow-xl"
    >
        <span className="sr-only">{label}</span>
        {icon}
    </motion.a>
);

const FooterLink: React.FC<{ children: React.ReactNode; onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void }> = ({ children, onClick }) => (
    <li>
        <a 
            href="#" 
            onClick={onClick} 
            className="text-gray-400 hover:text-indigo-400 transition-all duration-300 inline-flex items-center group font-medium"
        >
            <ArrowRight size={14} className="mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            {children}
        </a>
    </li>
);

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, page: string, anchor?: string) => {
        e.preventDefault();
        onNavigate(page, anchor);
    };

    return (
        <footer className="bg-gray-950 text-gray-400 border-t border-white/5">
            <div className="container mx-auto py-20 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    
                    {/* Column 1: Brand & Socials */}
                    <div className="space-y-8">
                        <Logo />
                        <p className="text-gray-500 leading-relaxed font-medium">
                            Turning your creative visions into high-quality physical realities. From custom signage to personalized gifts, we deliver excellence in every piece.
                        </p>
                        <div className="flex space-x-4">
                            <SocialIcon href="#" label="YouTube" icon={<Youtube size={20} />} />
                            <SocialIcon href="#" label="Instagram" icon={<Instagram size={20} />} />
                        </div>
                    </div>

                    {/* Column 2: Services */}
                    <div>
                        <h3 className="text-xs font-black text-white tracking-widest uppercase mb-8">Our Services</h3>
                        <ul className="space-y-4">
                            <FooterLink onClick={(e) => handleNavigate(e, 'custom-signs')}>Signage Solutions</FooterLink>
                            <FooterLink onClick={(e) => handleNavigate(e, 'display-promotional')}>Display & Promotional</FooterLink>
                            <FooterLink onClick={(e) => handleNavigate(e, 'personalized-gifts')}>Personalized Gifts</FooterLink>
                            <FooterLink onClick={(e) => handleNavigate(e, 'educational-kids')}>Educational Products</FooterLink>
                        </ul>
                    </div>

                    {/* Column 3: Quick Links */}
                    <div>
                        <h3 className="text-xs font-black text-white tracking-widest uppercase mb-8">Quick Links</h3>
                        <ul className="space-y-4">
                            <FooterLink onClick={(e) => handleNavigate(e, 'main')}>Home</FooterLink>
                            <FooterLink onClick={(e) => handleNavigate(e, 'trending')}>Trending</FooterLink>
                            <FooterLink onClick={(e) => handleNavigate(e, 'main', '#gallery')}>Gallery</FooterLink>
                            <FooterLink onClick={(e) => handleNavigate(e, 'main', '#contact')}>Contact Us</FooterLink>
                        </ul>
                    </div>
                    
                    {/* Column 4: Contact */}
                    <div>
                        <h3 className="text-xs font-black text-white tracking-widest uppercase mb-8">Get in Touch</h3>
                        <ul className="space-y-6">
                            <li className="flex items-start group">
                                <div className="p-3 bg-gray-900 rounded-xl text-indigo-400 mr-4 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <span className="block text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">Phone</span>
                                    <a href="tel:+911234567890" className="text-gray-300 hover:text-indigo-400 font-bold transition-colors">+91 12345 67890</a>
                                </div>
                            </li>
                            <li className="flex items-start group">
                                <div className="p-3 bg-gray-900 rounded-xl text-indigo-400 mr-4 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <span className="block text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">Email</span>
                                    <a href="mailto:contact@kriatech.com" className="text-gray-300 hover:text-indigo-400 font-bold transition-colors">contact@kriatech.com</a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="bg-black/40 border-t border-white/5">
                <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold uppercase tracking-widest">
                    <p className="text-gray-600">&copy; {new Date().getFullYear()} KriaTech. All rights reserved.</p>
                    <div className="flex space-x-8">
                        <a href="#" className="text-gray-600 hover:text-white transition-colors flex items-center gap-2">
                            Privacy Policy <ExternalLink size={12} />
                        </a>
                        <a href="#" className="text-gray-600 hover:text-white transition-colors flex items-center gap-2">
                            Terms of Service <ExternalLink size={12} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
