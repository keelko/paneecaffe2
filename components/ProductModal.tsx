import React, { useState, useMemo } from 'react';
import { Product, CartItem, CartItemVariant, Extra, SelectedExtra } from '../types';
import { REMOVABLE_INGREDIENTS, EXTRAS_BURGER, EXTRAS_SAUCES, DRINKS, FRY_SAUCES } from '../constants';
import XMarkIcon from './icons/XMarkIcon';
import QuantitySelector from './QuantitySelector';
import BurgerIcon from './icons/BurgerIcon';
import MenuIcon from './icons/MenuIcon';
import DrinkIcon from './icons/DrinkIcon';
import FriesIcon from './icons/FriesIcon';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (item: Omit<CartItem, 'id' | 'quantity'>, quantity: number) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [variant, setVariant] = useState<CartItemVariant>('panino');
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [addedExtras, setAddedExtras] = useState<SelectedExtra[]>([]);
  const [selectedDrinkId, setSelectedDrinkId] = useState<number | null>(null);
  const [selectedFrySauces, setSelectedFrySauces] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [drinkError, setDrinkError] = useState(false);

  const hasMenuOption = product.menuPrice !== undefined;
  
  const availableRemovableIngredients = useMemo(() => {
    if (!product.ingredients) return [];
    const productIngredientsLower = product.ingredients.map(i => i.toLowerCase());
    return REMOVABLE_INGREDIENTS.filter(removable => 
      productIngredientsLower.some(prodIng => prodIng.includes(removable))
    );
  }, [product.ingredients]);

  const currentPrice = useMemo(() => {
    let basePrice = variant === 'menu' && hasMenuOption ? product.menuPrice! : product.price;
    const extrasPrice = addedExtras.reduce((total, extra) => total + extra.price, 0);
    return basePrice + extrasPrice;
  }, [variant, hasMenuOption, product.price, product.menuPrice, addedExtras]);

  const handleToggleIngredient = (ingredient: string) => {
    setRemovedIngredients(prev => 
      prev.includes(ingredient) ? prev.filter(i => i !== ingredient) : [...prev, ingredient]
    );
  };

  const handleToggleExtra = (extra: Extra) => {
    setAddedExtras(prev =>
      prev.some(e => e.name === extra.name)
        ? prev.filter(e => e.name !== extra.name)
        : [...prev, extra]
    );
  };

  const handleToggleFrySauce = (sauceName: string) => {
    setSelectedFrySauces(prev =>
        prev.includes(sauceName)
            ? prev.filter(s => s !== sauceName)
            : [...prev, sauceName]
    );
  };

  const handleAddToCartClick = () => {
    if (variant === 'menu' && !selectedDrinkId) {
        setDrinkError(true);
        setTimeout(() => setDrinkError(false), 3000);
        return;
    }
    const selectedDrink = DRINKS.find(d => d.id === selectedDrinkId);

    const item: Omit<CartItem, 'id' | 'quantity'> = {
        product,
        variant,
        notes,
        removedIngredients,
        addedExtras,
        selectedDrink: variant === 'menu' ? selectedDrink : undefined,
        selectedFrySauces: variant === 'menu' ? selectedFrySauces : undefined,
        finalPrice: currentPrice,
    };
    onAddToCart(item, quantity);
    onClose();
  };

  const canBeCustomized = product.category === 'hamburger' || product.category === 'sandwich-maiale' || product.category === 'sandwich-pollo' || product.category === 'veggy';

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={product.image} alt={product.name} className="w-full h-52 object-cover rounded-t-lg" />
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 bg-gray-900/50 p-2 rounded-full text-white hover:bg-gray-900/80 transition-colors"
            aria-label="Chiudi modale"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto scrollbar-hide">
          <h2 className="text-3xl font-bold text-white">{product.name}</h2>
          <p className="text-amber-400 text-2xl font-semibold mt-1">€{currentPrice.toFixed(2)}</p>
          <p className="text-gray-300 mt-4">{product.description}</p>

          {hasMenuOption && (
            <div className="my-4 grid grid-cols-2 gap-2 rounded-md p-1 bg-gray-900">
              <button onClick={() => setVariant('panino')} className={`w-full py-2 text-sm rounded transition-all flex items-center justify-center gap-2 ${variant === 'panino' ? 'bg-amber-500 text-gray-900 font-bold shadow-md' : 'text-white hover:bg-gray-700'}`}>
                <BurgerIcon className="h-5 w-5" /> Panino
              </button>
              <button onClick={() => setVariant('menu')} className={`w-full py-2 text-sm rounded transition-all flex items-center justify-center gap-2 ${variant === 'menu' ? 'bg-amber-500 text-gray-900 font-bold shadow-md' : 'text-white hover:bg-gray-700'}`}>
                <MenuIcon className="h-5 w-5" /> Menù (+€{(product.menuPrice! - product.price).toFixed(2)})
              </button>
            </div>
          )}

          {variant === 'menu' && hasMenuOption && (
            <div className="mt-4 space-y-4">
                 <div className="p-4 bg-gray-900/50 rounded-md">
                    <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2"><DrinkIcon className="h-6 w-6 text-amber-400"/> Scegli la Bibita (inclusa)</h3>
                    <select value={selectedDrinkId ?? ''} onChange={(e) => setSelectedDrinkId(Number(e.target.value))} className={`w-full bg-gray-700 text-white border rounded-md p-2 focus:ring-2 focus:ring-amber-500 outline-none transition-all ${drinkError ? 'border-red-500 ring-2 ring-red-500/50' : 'border-gray-600'}`}>
                        <option value="" disabled>Seleziona una bibita...</option>
                        {DRINKS.map(drink => <option key={drink.id} value={drink.id}>{drink.name}</option>)}
                    </select>
                    {drinkError && <p className="text-red-400 text-sm mt-2">Per favore, seleziona una bibita per il menù.</p>}
                 </div>
                 <div className="p-4 bg-gray-900/50 rounded-md">
                    <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2"><FriesIcon className="h-6 w-6 text-amber-400"/> Aggiungi Salse per le Patatine</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {FRY_SAUCES.map(sauce => (
                            <button key={sauce.name} onClick={() => handleToggleFrySauce(sauce.name)} className={`p-2 rounded-md text-sm border ${selectedFrySauces.includes(sauce.name) ? 'bg-amber-500 border-amber-500 text-black font-bold' : 'bg-gray-700 border-gray-600 hover:bg-gray-600'}`}>
                                {sauce.name}
                            </button>
                        ))}
                    </div>
                 </div>
            </div>
          )}
          
          {canBeCustomized && (
            <>
              {availableRemovableIngredients.length > 0 && (
                <div className="mt-4 p-4 bg-red-900/20 border border-red-500/30 rounded-md">
                  <h3 className="text-lg font-semibold text-red-300 mb-2">Rimuovi Ingredienti</h3>
                  <div className="flex flex-wrap gap-2">
                    {availableRemovableIngredients.map(ing => (
                      <button key={ing} onClick={() => handleToggleIngredient(ing)} className={`px-3 py-1 rounded-full text-sm transition-colors ${removedIngredients.includes(ing) ? 'bg-red-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                        <span className={removedIngredients.includes(ing) ? 'line-through' : ''}>{ing.charAt(0).toUpperCase() + ing.slice(1)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-4 p-4 bg-green-900/20 border border-green-500/30 rounded-md">
                <h3 className="text-lg font-semibold text-green-300 mb-2 flex items-center gap-2"><BurgerIcon className="h-5 w-5"/> Aggiungi Extra Panino</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[...EXTRAS_BURGER, ...EXTRAS_SAUCES].map(extra => (
                        <button key={extra.name} onClick={() => handleToggleExtra(extra)} className={`p-2 rounded-md text-sm border ${addedExtras.some(e => e.name === extra.name) ? 'bg-amber-500 border-amber-500 text-black font-bold' : 'bg-gray-700 border-gray-600 hover:bg-gray-600'}`}>
                            {extra.name} (+€{extra.price.toFixed(2)})
                        </button>
                    ))}
                </div>
              </div>
            </>
          )}

          {!product.isDrink &&
            <div className="mt-4">
                <label htmlFor={`notes-${product.id}`} className="text-sm text-gray-300">Note aggiuntive:</label>
                <input id={`notes-${product.id}`} type="text" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full bg-gray-700 text-white border border-gray-600 rounded-md p-2 mt-1 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Altre richieste..."/>
            </div>
          }
        </div>
        <div className="p-6 mt-auto border-t border-gray-700 bg-gray-900 rounded-b-lg">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} />
            <button onClick={handleAddToCartClick} className="w-full sm:w-auto flex-grow bg-amber-500 text-gray-900 font-bold py-3 px-6 rounded-md hover:bg-amber-400 transition-colors">
              Aggiungi {quantity} al Carrello
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;