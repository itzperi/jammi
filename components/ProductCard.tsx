
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    label: string;
    shortDesc: string;
    price: number;
    image: string;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div className="group cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-background-light mb-6">
        <img alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={product.image}/>
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{product.label}</div>
      </div>
      <h4 className="font-serif text-2xl mb-2 group-hover:text-primary transition-colors">{product.name}</h4>
      <p className="text-forest/60 text-sm mb-4 font-dm">{product.shortDesc}</p>
      <div className="flex items-center justify-between border-t border-cream-dark pt-4">
        <span className="text-xl font-bold font-dm">₹{product.price.toLocaleString()}</span>
        <button 
          className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            navigate('/checkout');
          }}
        >
          Quick Add +
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
