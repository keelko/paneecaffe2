import React from 'react';
import Logo from './Logo';
import ShoppingCartIcon from './icons/ShoppingCartIcon';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartItemCount, onCartClick }) => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-40 shadow-lg shadow-black/20">
      <div className="container mx-auto px-4 h-20 flex justify-between items-center">
        <div className="flex items-center">
            <Logo className="h-16 w-16"/>
            <span className="text-2xl font-bold tracking-widest ml-4 text-white">PANE & CAFFÈ</span>
        </div>
        
        <button
          onClick={onCartClick}
          className="relative text-white hover:text-amber-400 transition-colors duration-300 p-2 rounded-full hover:bg-gray-700"
          aria-label="Apri carrello"
        >
          <ShoppingCartIcon className="h-8 w-8" />
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default React.memo(Header);