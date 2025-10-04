
import React from 'react';
import PlusIcon from './icons/PlusIcon';
import MinusIcon from './icons/MinusIcon';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({ quantity, onQuantityChange }) => {
  return (
    <div className="flex items-center rounded-md bg-gray-700">
      <button
        onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
        className="text-white p-2 rounded-l-md hover:bg-gray-600 transition-colors"
        aria-label="Riduci quantità"
      >
        <MinusIcon className="h-5 w-5" />
      </button>
      <span className="px-4 text-lg font-bold w-12 text-center">{quantity}</span>
      <button
        onClick={() => onQuantityChange(quantity + 1)}
        className="text-white p-2 rounded-r-md hover:bg-gray-600 transition-colors"
        aria-label="Aumenta quantità"
      >
        <PlusIcon className="h-5 w-5" />
      </button>
    </div>
  );
};

export default QuantitySelector;
