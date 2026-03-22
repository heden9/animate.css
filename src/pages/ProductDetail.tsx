import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, ArrowLeft } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/data/mock';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [activeImage, setActiveImage] = useState(0);

  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const reviews = MOCK_REVIEWS.filter(r => r.productId === id);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/products" className="text-brand-purple hover:underline">Return to Shop</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Link to="/products" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-brand-purple transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Image Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4 h-[60vh] md:h-[80vh]">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto no-scrollbar md:w-24 shrink-0">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-20 md:w-full aspect-square shrink-0 border-2 transition-colors ${activeImage === idx ? 'border-brand-dark' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            
            <div className="flex-grow bg-brand-gray/30 relative overflow-hidden h-full">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={product.images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                {product.isNewRelease && (
                  <span className="bg-brand-purple text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">New</span>
                )}
                <span className="text-brand-dark/60 font-bold uppercase tracking-wider text-sm">{product.category}</span>
              </div>
              <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tighter mb-4 leading-none uppercase">
                {product.name}
              </h1>
              <p className="font-display font-bold text-3xl mb-6">${product.price}</p>
              <p className="text-lg text-brand-dark/70 font-light leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-6 py-6 border-y border-brand-gray-dark mb-8 text-sm">
                <div>
                  <span className="block text-brand-dark/50 uppercase tracking-wider mb-1">Material</span>
                  <span className="font-bold">{product.material}</span>
                </div>
                <div>
                  <span className="block text-brand-dark/50 uppercase tracking-wider mb-1">Size</span>
                  <span className="font-bold">{product.size}</span>
                </div>
              </div>
            </div>

            <button className="w-full bg-brand-dark text-white py-5 font-bold text-lg tracking-wider uppercase hover:bg-brand-yellow hover:text-brand-dark transition-colors flex items-center justify-center gap-3 group mb-4">
              <ShoppingBag size={24} className="group-hover:scale-110 transition-transform" />
              Add to Cart
            </button>
            <p className="text-center text-sm text-brand-dark/50">Free shipping on orders over $150</p>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-32 pt-16 border-t border-brand-gray-dark">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tighter mb-12 uppercase">
            Collector Reviews
          </h2>

          {reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review) => (
                <div key={review.id} className="bg-brand-gray/20 p-8">
                  <div className="flex text-brand-yellow mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} strokeWidth={i < review.rating ? 0 : 2} />
                    ))}
                  </div>
                  <p className="text-lg mb-6 leading-relaxed">"{review.content}"</p>
                  <div className="flex justify-between items-center text-sm text-brand-dark/60 font-bold uppercase tracking-wider">
                    <span>{review.userName}</span>
                    <span>{new Date(review.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-brand-dark/50 font-bold uppercase tracking-wider">No reviews yet for this product.</p>
          )}
        </div>
      </div>
    </div>
  );
}
