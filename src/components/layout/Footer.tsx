import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white py-16 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="font-display font-bold text-3xl tracking-tighter uppercase mb-6 block">
            LABUBU<span className="text-brand-yellow">.</span>
          </Link>
          <p className="text-brand-gray/60 max-w-sm font-light leading-relaxed">
            Discover the latest collection of Labubu figures. A perfect blend of street culture, contemporary art, and collectible toys.
          </p>
        </div>
        
        <div>
          <h4 className="font-display font-bold mb-6 tracking-wider">SHOP</h4>
          <ul className="space-y-4 text-brand-gray/60 text-sm">
            <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
            <li><Link to="/products" className="hover:text-white transition-colors">New Releases</Link></li>
            <li><Link to="/products" className="hover:text-white transition-colors">Blind Boxes</Link></li>
            <li><Link to="/products" className="hover:text-white transition-colors">Figures</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6 tracking-wider">SUPPORT</h4>
          <ul className="space-y-4 text-brand-gray/60 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-brand-gray/40">
        <p>&copy; {new Date().getFullYear()} LABUBU. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
