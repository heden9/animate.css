import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const headerClasses = cn(
    'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-6 md:px-12 py-4 flex items-center justify-between',
    {
      'bg-transparent text-white': isHome && !isScrolled && !isMobileMenuOpen,
      'bg-white text-brand-dark shadow-sm': !isHome || isScrolled || isMobileMenuOpen,
    }
  );

  return (
    <>
      <header className={headerClasses}>
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 -ml-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link 
          to="/" 
          className="font-display font-bold text-2xl tracking-tighter uppercase absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
        >
          LABUBU<span className="text-brand-purple">.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide">
          <Link to="/" className="hover:text-brand-purple transition-colors">HOME</Link>
          <Link to="/products" className="hover:text-brand-purple transition-colors">SHOP</Link>
          <Link to="/about" className="hover:text-brand-purple transition-colors">COLLECTIONS</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:text-brand-purple transition-colors">
            <Search size={20} strokeWidth={2.5} />
          </button>
          <Link to="/auth" className="p-2 hover:text-brand-purple transition-colors hidden md:block">
            <User size={20} strokeWidth={2.5} />
          </Link>
          <button className="p-2 hover:text-brand-purple transition-colors relative">
            <ShoppingBag size={20} strokeWidth={2.5} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-brand-yellow rounded-full"></span>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 text-brand-dark md:hidden"
          >
            <nav className="flex flex-col gap-6 text-2xl font-display font-bold tracking-tight">
              <Link to="/">Home</Link>
              <Link to="/products">Shop All</Link>
              <Link to="/auth">Sign In / Register</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
