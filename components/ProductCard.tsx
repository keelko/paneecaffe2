import React from 'react';
import { Product, CartItem, CartItemVariant } from '../types';
import BurgerIcon from './icons/BurgerIcon';
import MenuIcon from './icons/MenuIcon';

interface ProductCardProps {
  product: Product;
  onAddToCart: (item: Omit<CartItem, 'id' | 'quantity'>, quantity: number) => void;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  const hasMenuOption = product.menuPrice !== undefined;
  
  const handleQuickAdd = () => {
    // For drinks or simple items without options, add directly
    if (product.isDrink || (!hasMenuOption && product.category !== 'hamburger' && product.category !== 'sandwich-maiale' && product.category !== 'sandwich-pollo' && product.category !== 'veggy')) {
        onAddToCart({
            product,
            notes: '',
            variant: 'panino', // default variant for non-menu items
            removedIngredients: [],
            addedExtras: [],
            finalPrice: product.price,
        }, 1);
    } else {
        // For complex items, always open modal to force customization
        onViewDetails(product);
    }
  };


  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg group flex flex-col">
      <div className="relative overflow-hidden cursor-pointer" onClick={() => onViewDetails(product)}>
          <img src={product.image} alt={product.name} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
             <p className="text-white font-bold text-lg border-2 border-white rounded-full px-4 py-2">Dettagli</p>
          </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white">{product.name}</h3>
        <p className="text-gray-400 mt-1 text-sm flex-grow">{product.description}</p>
        
        <div className="mt-auto pt-4">
            <div className="flex justify-between items-center mb-4">
                <p className="text-amber-400 text-2xl font-semibold">
                    €{product.price.toFixed(2)}
                    {hasMenuOption && (
                         <span className="text-white text-base font-normal ml-2">/ Menù €{product.menuPrice!.toFixed(2)}</span>
                    )}
                </p>
            </div>
            <button
                onClick={handleQuickAdd}
                className="w-full bg-amber-500 text-gray-900 font-bold py-2 px-4 rounded-md hover:bg-amber-400 transition-colors duration-300"
            >
                {product.isDrink || (!hasMenuOption && product.category !== 'hamburger' && product.category !== 'sandwich-maiale' && product.category !== 'sandwich-pollo' && product.category !== 'veggy') ? 'Aggiungi' : 'Personalizza'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;