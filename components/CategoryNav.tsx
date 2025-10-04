import React from 'react';
import { ProductCategory } from '../types';

interface CategoryNavProps {
    categories: ProductCategory[];
    activeCategory: ProductCategory;
    onSelectCategory: (category: ProductCategory | 'contatti') => void;
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
    'hamburger': 'Hamburger',
    'sandwich-maiale': 'Sandwiches di Maiale',
    'sandwich-pollo': 'Sandwiches di Pollo',
    'veggy': 'Vegetariano',
    'kids-junior': "Menù Kids & Junior",
    'chips': 'Chips',
    'starter': 'Starter',
    'box': 'Box',
    'dolci': 'Dolci',
    'salse': 'Le Nostre Salse',
    'drink': 'Bibite',
};

const CategoryNav: React.FC<CategoryNavProps> = ({ categories, activeCategory, onSelectCategory }) => {
    return (
        <nav className="sticky top-20 bg-gray-900/90 backdrop-blur-sm z-30 shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex space-x-4 overflow-x-auto py-3 scrollbar-hide">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => onSelectCategory(category)}
                            className={`px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-colors duration-300 ${activeCategory === category ? 'bg-amber-500 text-gray-900' : 'text-white hover:bg-gray-700'}`}
                        >
                            {CATEGORY_LABELS[category] || category}
                        </button>
                    ))}
                    <button
                        onClick={() => onSelectCategory('contatti')}
                        className={`px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-colors duration-300 text-cyan-400 hover:text-cyan-300`}
                    >
                        Contatti
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default CategoryNav;