import { Instagram, Music } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <Link to="/" className="text-3xl font-serif font-bold text-gold mb-6 block">SORA</Link>
            <p className="text-white/40 max-w-xs leading-relaxed">
              Experience the perfect blend of Asian culinary excellence and the vibrant nightlife of Douala. Your destination for unforgettable evenings.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-white mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-gold transition-colors">Menu</Link></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#reservation" className="hover:text-gold transition-colors">Reservation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-white mb-6">Newsletter</h4>
            <p className="text-white/40 text-xs mb-4">Subscribe to get updates on special events and new menu items.</p>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-gold" />
              <button className="bg-gold text-rich-black px-4 py-2 rounded-r-lg font-bold text-xs">JOIN</button>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs">© {new Date().getFullYear()} SORA RESTO LOUNGE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 text-white/20 text-xs uppercase tracking-widest">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
