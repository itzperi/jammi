
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 mt-10">
      <nav className="flex flex-wrap gap-2 py-4 mb-4 text-[#927654] text-sm font-medium">
        <button onClick={() => navigate('/')}>Home</button>
        <span>/</span>
        <button onClick={() => navigate('/shop')}>Wellness</button>
        <span>/</span>
        <span className="text-forest">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="flex flex-col gap-4">
          <div className="w-full bg-cream-dark rounded-xl overflow-hidden aspect-square flex items-center justify-center p-12">
            <img src={product.image} className="w-full h-full object-contain mix-blend-multiply" alt={product.name} />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex gap-2 items-center">
              <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{product.label}</span>
              <div className="flex items-center text-primary">
                {[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined text-sm">star</span>)}
                <span className="ml-2 text-sm text-[#927654] font-medium">4.8 (120 Reviews)</span>
              </div>
            </div>
            <h1 className="text-5xl font-serif text-forest mt-2">{product.name}</h1>
            <p className="text-3xl font-bold text-primary mt-2">₹{product.price.toLocaleString()}</p>
          </div>

          <div className="border-t border-b border-cream-dark py-6">
             <p className="text-sm font-bold uppercase text-[#927654] mb-4">Select Size</p>
             <div className="flex gap-3">
               <button className="px-6 py-2 rounded-xl border-2 border-primary bg-primary/10 text-primary font-bold">200ml</button>
               <button className="px-6 py-2 rounded-xl border-2 border-cream-dark text-[#927654] font-bold">500ml</button>
             </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg">Product Description</h3>
            <p className="text-forest/80 leading-relaxed font-dm">
              {product.shortDesc} A heritage formulation passed down through generations. Potent Ayurvedic syrup designed to rejuvenate function and improve overall metabolic health.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              className="flex-1 bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 flex items-center justify-center gap-2"
              onClick={() => navigate('/checkout')}
            >
              <span className="material-symbols-outlined">shopping_cart</span>
              Add to Cart
            </button>
            <button className="flex-1 border-2 border-[#2D5A27] text-[#2D5A27] font-bold py-4 rounded-xl hover:bg-[#2D5A27]/5 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">medical_services</span>
              Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
