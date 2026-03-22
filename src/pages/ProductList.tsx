import { useState } from 'react';
import { motion } from 'framer-motion';
import { MOCK_PRODUCTS } from '@/data/mock';
import { ProductCard } from '@/components/ProductCard';

const CATEGORIES = ['All', 'Blind Box', 'Figure', 'Plush'];

export function ProductList() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto min-h-screen">
      <div className="mb-16">
        <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tighter mb-6 uppercase">
          Collections
        </h1>
        
        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 mt-8">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full border-2 font-bold text-sm tracking-wider uppercase transition-colors ${
                activeCategory === category 
                  ? 'bg-brand-dark border-brand-dark text-white' 
                  : 'bg-transparent border-brand-gray-dark text-brand-dark hover:border-brand-dark'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        {filteredProducts.map((product, idx) => (
          <ProductCard key={product.id} product={product} index={idx} />
        ))}
      </motion.div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-24 text-brand-dark/50">
          <p className="text-xl font-bold">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}
