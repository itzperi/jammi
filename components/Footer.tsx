
import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const clickCount = useRef(0);
  // Using ReturnType<typeof setTimeout> instead of NodeJS.Timeout to fix the 'Cannot find namespace NodeJS' error in browser environments.
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleAdminAccess = () => {
    clickCount.current += 1;
    
    // Clear previous reset timer if it exists
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
    }

    if (clickCount.current === 3) {
      clickCount.current = 0;
      const user = prompt("Username:");
      const pass = prompt("Password:");
      if (user === "Jammi" && pass === "Jammi") {
        navigate('/admin');
      } else if (user !== null) {
        alert("Unauthorized access attempt.");
      }
    } else {
      // Reset the counter if the user stops clicking for more than 1 second
      clickTimer.current = setTimeout(() => {
        clickCount.current = 0;
      }, 1000);
    }
  };

  return (
    <footer className="bg-white py-20 border-t border-cream-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        <div className="space-y-8">
          <div className="flex items-center gap-2 cursor-pointer group select-none" onClick={handleAdminAccess}>
            <svg className="size-6 text-saffron transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 48 48">
              <path d="M39.5563 34.1455V13.8546C39.5563 15.708 36.8773 17.3437 32.7927 18.3189C30.2914 18.916 27.263 19.2655 24 19.2655C20.737 19.2655 17.7086 18.916 15.2073 18.3189C11.1227 17.3437 8.44365 15.708 8.44365 13.8546V34.1455C8.44365 35.9988 11.1227 37.6346 15.2073 38.6098C17.7086 39.2069 20.737 39.5564 24 39.5564C27.1288 39.5564 30.2914 39.2069 32.7927 38.6098C36.8773 37.6346 39.5563 35.9988 39.5563 34.1455Z"></path>
            </svg>
            <h2 className="text-2xl font-bold font-serif text-forest">Jammi</h2>
          </div>
          <p className="text-forest/50 text-sm leading-relaxed max-w-xs">
            Rooted in Chennai since 1900, Jammi Pharmaceuticals bridges the gap between traditional Ayurvedic wisdom and contemporary healthcare needs.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-8 text-forest uppercase tracking-widest text-xs">Navigation</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><a className="hover:text-primary transition-colors" href="#/shop">Curated Shop</a></li>
            <li><a className="hover:text-primary transition-colors" href="#/doctors">Doctor Portal</a></li>
            <li><a className="hover:text-primary transition-colors" href="#/heritage">Heritage Story</a></li>
            <li><a className="hover:text-primary transition-colors" href="#/consultation">Consultation</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-8 text-forest uppercase tracking-widest text-xs">Customer Care</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><a className="hover:text-primary transition-colors" href="#">Shipping & Returns</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">FAQs</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-8 text-forest uppercase tracking-widest text-xs">Reach Us</h4>
          <div className="space-y-4">
            <p className="text-sm font-medium">Chennai, Tamil Nadu, India</p>
            <p className="text-sm font-medium">hello@jammi.com</p>
            <div className="flex gap-4 pt-4">
              <span className="size-10 rounded-full border border-cream-dark flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
                <span className="material-symbols-outlined text-sm">public</span>
              </span>
              <span className="size-10 rounded-full border border-cream-dark flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
                <span className="material-symbols-outlined text-sm">mail</span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-20 pt-8 border-t border-cream-dark flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-forest/40">
        <span>© 2024 Jammi Pharmaceuticals Private Limited.</span>
        <span>Handcrafted in Chennai, India.</span>
      </div>
    </footer>
  );
};

export default Footer;
