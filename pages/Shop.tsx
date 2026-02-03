
import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../constants';

const Shop: React.FC = () => {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-10 mt-10">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar (Left) */}
        <aside className={`w-full lg:w-64 shrink-0 space-y-8 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">filter_list</span>
              Filters
            </h3>
            <div className="mb-8">
              <p className="font-semibold text-sm uppercase tracking-wider text-[#927654] mb-4">Category</p>
              <div className="flex flex-col gap-1">
                {['Digestive Health', 'Immunity Boosters', 'Skin & Hair Care', 'Stress Relief'].map(cat => (
                  <label key={cat} className="flex items-center gap-3 py-1.5 cursor-pointer group">
                    <input className="h-5 w-5 rounded border-border-tan border-2 bg-transparent text-primary focus:ring-0" type="checkbox"/>
                    <span className="text-sm group-hover:text-primary transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="mb-8">
              <p className="font-semibold text-sm uppercase tracking-wider text-[#927654] mb-4">Price Range</p>
              <div className="px-2">
                <div className="h-1 w-full bg-cream-dark rounded-full relative mb-6">
                  <div className="absolute inset-y-0 left-[20%] right-[30%] bg-primary"></div>
                  <div className="absolute -top-1.5 left-[20%] size-4 rounded-full bg-primary border-2 border-white shadow-sm"></div>
                  <div className="absolute -top-1.5 right-[30%] size-4 rounded-full bg-primary border-2 border-white shadow-sm"></div>
                </div>
                <div className="flex justify-between text-xs font-medium">
                  <span>₹250</span>
                  <span>₹2,500</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-1 serif">Wellness Shop</h2>
              <p className="text-sm text-[#927654]">Showing heritage collections</p>
            </div>
            <div className="flex items-center gap-2">
              <button 
                className="lg:hidden p-2 bg-cream-dark rounded-lg flex items-center gap-2 text-sm font-bold"
                onClick={() => setShowFilters(!showFilters)}
              >
                <span className="material-symbols-outlined">tune</span>
              </button>
              <div className="flex items-center gap-3 bg-white p-1 rounded-lg border border-cream-dark shadow-sm">
                <button className="px-4 py-1.5 text-xs font-semibold rounded-md bg-primary text-white">Popularity</button>
                <button className="px-4 py-1.5 text-xs font-semibold rounded-md hover:bg-cream-dark">Price</button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {MOCK_PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
            {/* Repeat mock data for visual density */}
            {MOCK_PRODUCTS.map(product => (
              <ProductCard key={product.id + '_dup'} product={{...product, id: product.id + '_dup'}} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
