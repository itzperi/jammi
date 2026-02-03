
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 z-50 w-full glass-header">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="text-forest transition-transform group-hover:rotate-12">
            <svg className="size-8" fill="currentColor" viewBox="0 0 48 48">
              <path d="M39.5563 34.1455V13.8546C39.5563 15.708 36.8773 17.3437 32.7927 18.3189C30.2914 18.916 27.263 19.2655 24 19.2655C20.737 19.2655 17.7086 18.916 15.2073 18.3189C11.1227 17.3437 8.44365 15.708 8.44365 13.8546V34.1455C8.44365 35.9988 11.1227 37.6346 15.2073 38.6098C17.7086 39.2069 20.737 39.5564 24 39.5564C27.1288 39.5564 30.2914 39.2069 32.7927 38.6098C36.8773 37.6346 39.5563 35.9988 39.5563 34.1455Z"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-serif font-bold tracking-tight text-forest">Jammi</h2>
        </Link>
        <nav className="hidden lg:flex items-center gap-10 font-serif text-lg">
          <Link className="hover:text-primary transition-colors" to="/shop">Curated Shop</Link>
          <Link className="hover:text-primary transition-colors" to="/doctors">Doctor Community</Link>
          <Link className="hover:text-primary transition-colors" to="/heritage">Heritage</Link>
          <Link className="hover:text-primary transition-colors" to="/consultation">Book Consultation</Link>
        </nav>
        <div className="flex items-center gap-6">
          <Link to="/checkout" className="relative p-2 hover:bg-forest/5 rounded-full transition-colors">
            <span className="material-symbols-outlined text-2xl">shopping_bag</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-saffron rounded-full"></span>
          </Link>
          <button className="lg:hidden p-2">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
