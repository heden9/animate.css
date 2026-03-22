import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '@/data/mock';
import { ProductCard } from '@/components/ProductCard';

const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?auto=format&fit=crop&q=80&w=2000',
    title: 'THE MONSTERS',
    subtitle: 'HAVE A SEAT',
    color: 'bg-brand-purple'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=2000',
    title: 'KAWS X LABUBU',
    subtitle: 'LIMITED EDITION',
    color: 'bg-brand-dark'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=2000',
    title: 'MACARON SERIES',
    subtitle: 'SWEET & REBEL',
    color: 'bg-brand-yellow text-brand-dark'
  }
];

export function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const newReleases = MOCK_PRODUCTS.filter(p => p.isNewRelease).slice(0, 4);
  const trending = MOCK_PRODUCTS.filter(p => p.isTrending).slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-brand-dark">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img 
              src={HERO_SLIDES[currentSlide].image} 
              alt="Hero" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white px-4">
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-sm md:text-base tracking-[0.3em] uppercase mb-4"
              >
                {HERO_SLIDES[currentSlide].subtitle}
              </motion.p>
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-display font-bold text-5xl md:text-8xl lg:text-9xl tracking-tighter mb-8"
              >
                {HERO_SLIDES[currentSlide].title}
              </motion.h1>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Link 
                  to="/products" 
                  className={`inline-flex items-center gap-2 px-8 py-4 font-bold tracking-wider uppercase transition-transform hover:scale-105 ${HERO_SLIDES[currentSlide].color} ${HERO_SLIDES[currentSlide].color.includes('text-') ? '' : 'text-white'}`}
                >
                  Shop Now <ChevronRight size={20} />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-12 h-1 transition-colors ${
                currentSlide === idx ? 'bg-white' : 'bg-white/30'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* New Releases Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-2 uppercase">New Drops</h2>
            <p className="text-brand-dark/60">The latest additions to the monster family.</p>
          </div>
          <Link to="/products" className="hidden md:flex items-center gap-2 font-bold hover:text-brand-purple transition-colors uppercase tracking-wider text-sm">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {newReleases.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link to="/products" className="inline-flex items-center gap-2 font-bold uppercase tracking-wider text-sm border-b-2 border-brand-dark pb-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Featured Banner */}
      <section className="my-12 w-full h-[60vh] bg-brand-dark relative overflow-hidden flex items-center">
        <div className="absolute inset-0 opacity-50">
          <img 
            src="https://images.unsplash.com/photo-1580477371194-4593e3c7c6cb?auto=format&fit=crop&q=80&w=2000" 
            alt="Featured" 
            className="w-full h-full object-cover object-center grayscale"
          />
        </div>
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between">
          <div className="text-white max-w-xl">
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter mb-6 uppercase leading-none">
              Art <br/><span className="text-brand-yellow">Meets</span> <br/>Play.
            </h2>
            <p className="text-lg text-white/80 mb-8 font-light">
              Explore the intersection of contemporary art and designer toys with our exclusive Labubu collections.
            </p>
            <Link to="/products" className="bg-white text-brand-dark px-8 py-4 font-bold tracking-wider uppercase inline-block hover:bg-brand-yellow transition-colors">
              Explore Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-2 uppercase">Trending</h2>
            <p className="text-brand-dark/60">What everyone is talking about.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trending.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}
