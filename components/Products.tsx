import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X } from 'lucide-react';

interface Product {
  title: string;
  imageSrc: string;
  description?: string;
  price?: string;
}

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group relative w-full overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800 shadow-md transition-all duration-500 hover:shadow-2xl" 
    style={{ paddingBottom: '125%' }}
  >
    <img 
      src={product.imageSrc} 
      alt={product.title} 
      className="absolute h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110" 
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500"></div>
    
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onQuickView(product)}
        className="flex items-center gap-2 px-6 py-2 bg-white text-gray-900 rounded-full font-semibold shadow-lg hover:bg-indigo-50 transition-colors"
      >
        <Eye size={18} />
        Quick View
      </motion.button>
    </div>

    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
      <h3 className="text-lg font-bold leading-tight">{product.title}</h3>
      <p className="text-sm text-gray-300 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
        Customizable & Premium
      </p>
    </div>
  </motion.div>
);

const productCategories = [
    {
        title: "Signage Solutions",
        pageKey: "custom-signs",
        description: "Professional indoor & outdoor signage for businesses, industries, and events.",
        products: [
            { title: "Acrylic Signages", imageSrc: "https://picsum.photos/seed/AcrylicSignages/400/500", description: "High-quality acrylic signs with polished edges and custom mounting options." },
            { title: "Metal & ACP Signages", imageSrc: "https://picsum.photos/seed/MetalSignages/400/500", description: "Durable aluminum composite panel signs for long-lasting outdoor branding." },
            { title: "LED & Neon Signages", imageSrc: "https://picsum.photos/seed/LEDSignages/400/500", description: "Vibrant illuminated signs that make your brand stand out day and night." },
            { title: "Industrial & Safety Signage", imageSrc: "https://picsum.photos/seed/SafetySignage/400/500", description: "Compliant safety and directional signs for industrial environments." },
        ],
    },
    {
        title: "Display & Promotional Products",
        pageKey: "display-promotional",
        description: "Eye-catching solutions for branding, exhibitions, and marketing promotions.",
        products: [
            { title: "POP (Point-of-Purchase) Displays", imageSrc: "https://picsum.photos/seed/popdisplay/400/500", description: "Custom displays designed to drive impulse purchases at the point of sale." },
            { title: "Exhibition & Event Displays", imageSrc: "https://picsum.photos/seed/standee/400/500", description: "Portable and impactful display systems for trade shows and events." },
            { title: "Retail Branding", imageSrc: "https://picsum.photos/seed/RetailBranding/400/500", description: "Comprehensive retail graphics and branding elements for shop interiors." },
            { title: "Marketing Collaterals", imageSrc: "https://picsum.photos/seed/brochure/400/500", description: "High-quality printed materials to support your marketing campaigns." },
        ],
    },
    {
        title: "Custom Printing & Personalized Gifts",
        pageKey: "personalized-gifts",
        description: "Personalized printing and creative gifts for corporate, personal, and retail needs.",
        products: [
            { title: "Corporate Branding", imageSrc: "https://picsum.photos/seed/CorporateBranding/400/500", description: "Branded merchandise and gifts that reflect your corporate identity." },
            { title: "Sublimation Gifts", imageSrc: "https://picsum.photos/seed/logomug/400/500", description: "Customized mugs, coasters, and more using high-quality sublimation." },
            { title: "Photo & Canvas Printing", imageSrc: "https://picsum.photos/seed/CanvasPrinting/400/500", description: "Turn your memories into art with our premium canvas printing services." },
            { title: "Event & Personal Gifts", imageSrc: "https://picsum.photos/seed/eventpanel/400/500", description: "Unique gifts for weddings, birthdays, and special milestones." },
        ],
    },
    {
        title: "Educational & Kids Learning (KRIA KIDS)",
        pageKey: "educational-kids",
        description: "Creative educational materials, puzzles, and printables for children and schools.",
        products: [
            { title: "Educational Printables & Books", imageSrc: "https://picsum.photos/seed/kidsbooks/400/500", description: "Engaging learning materials designed to spark curiosity in young minds." },
            { title: "Wooden & Acrylic Puzzles", imageSrc: "https://picsum.photos/seed/kidspuzzles/400/500", description: "Durable and safe puzzles that help develop fine motor skills." },
            { title: "School Branding & Products", imageSrc: "https://picsum.photos/seed/schoolbranding/400/500", description: "Customized products for schools, from ID cards to wall graphics." },
            { title: "Classroom Décor & Posters", imageSrc: "https://picsum.photos/seed/classroomdecor/400/500", description: "Bright and educational posters to enhance the learning environment." },
        ],
    }
];

const QuickViewModal: React.FC<{ product: Product | null; onClose: () => void }> = ({ product, onClose }) => (
  <AnimatePresence>
    {product && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl flex flex-col md:flex-row"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="md:w-1/2 h-64 md:h-auto relative">
            <img src={product.imageSrc} alt={product.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
              <X size={24} />
            </button>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{product.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
              {product.description || "Our premium custom creations are crafted with precision and care to meet your specific needs. Contact us for customization options and pricing."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 dark:shadow-none">
                Inquire Now
              </button>
              <button className="flex-1 border-2 border-gray-200 dark:border-gray-700 hover:border-indigo-600 dark:hover:border-indigo-500 text-gray-900 dark:text-white py-4 rounded-xl font-bold transition-all">
                View Details
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

const ProductCategory: React.FC<{category: typeof productCategories[0]; onQuickView: (p: Product) => void; onNavigate: (page: string) => void}> = ({ category, onQuickView, onNavigate }) => {
    return (
        <div className="mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
                <button 
                  onClick={() => onNavigate(category.pageKey)}
                  className="group inline-block text-gray-900 dark:text-white"
                >
                  <h2 className="text-3xl md:text-4xl font-extrabold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {category.title}
                  </h2>
                </button>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">{category.description}</p>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {category.products.map((product, index) => (
                <motion.div 
                  key={product.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ProductCard product={product} onQuickView={onQuickView} />
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <button
                onClick={() => onNavigate(category.pageKey)}
                className="inline-flex items-center gap-2 px-8 py-3 text-lg font-bold text-indigo-600 dark:text-indigo-400 border-2 border-indigo-600 dark:border-indigo-400 rounded-xl hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-400 dark:hover:text-gray-900 transition-all"
              >
                View More {category.title}
              </button>
            </motion.div>
      </div>
    );
};

interface ProductsProps {
  onNavigate: (page: string) => void;
}

export const Products: React.FC<ProductsProps> = ({ onNavigate }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section id="products" className="py-24 bg-white dark:bg-gray-950 relative transition-colors duration-300">
      <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1586796677461-101535a05943?q=80&w=1974&auto=format&fit=crop" 
            alt="Creative workshop with tools and materials" 
            className="w-full h-full object-cover opacity-10 dark:opacity-5"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-white/95 dark:bg-gray-950/98"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {productCategories.map((category) => (
            <ProductCategory key={category.title} category={category} onQuickView={setSelectedProduct} onNavigate={onNavigate} />
        ))}
      </div>

      <QuickViewModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
};
;