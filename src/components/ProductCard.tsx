import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product } from '@/data/mock';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link to={`/products/${product.id}`} className="block relative bg-white aspect-square mb-4 overflow-hidden">
        {/* Background that appears on hover */}
        <div className="absolute inset-0 bg-brand-gray/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
        
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
          {product.isNewRelease && (
            <span className="bg-brand-purple text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
              New
            </span>
          )}
          {product.isTrending && (
            <span className="bg-brand-yellow text-brand-dark text-xs font-bold px-3 py-1 uppercase tracking-wider">
              Hot
            </span>
          )}
        </div>

        {/* Hover Action */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
          <button className="w-full bg-brand-dark text-white py-3 font-bold text-sm tracking-wider uppercase hover:bg-brand-purple transition-colors">
            Quick View
          </button>
        </div>
      </Link>

      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-brand-dark mb-1 leading-tight group-hover:text-brand-purple transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-brand-gray-dark text-brand-dark/60">{product.category}</p>
        </div>
        <p className="font-display font-bold text-lg">${product.price}</p>
      </div>
    </motion.div>
  );
}
