import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Product, CartItem, ProductCategory } from './types';
import { PRODUCTS } from './constants';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryNav, { CATEGORY_LABELS } from './components/CategoryNav';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartModal from './components/CartModal';
import Footer from './components/Footer';
import ContactInfo from './components/ContactInfo';
import AnimatedBurgerIcon from './components/icons/animated/AnimatedBurgerIcon';
import AnimatedPigIcon from './components/icons/animated/AnimatedPigIcon';
import AnimatedDrinkIcon from './components/icons/animated/AnimatedDrinkIcon';
import AnimatedChickenIcon from './components/icons/animated/AnimatedChickenIcon';
import AnimatedVeggyIcon from './components/icons/animated/AnimatedVeggyIcon';
import AnimatedKidsIcon from './components/icons/animated/AnimatedKidsIcon';
import AnimatedBoxIcon from './components/icons/animated/AnimatedBoxIcon';
import AnimatedChipsIcon from './components/icons/animated/AnimatedChipsIcon';
import AnimatedStarterIcon from './components/icons/animated/AnimatedStarterIcon';
import AnimatedDessertIcon from './components/icons/animated/AnimatedDessertIcon';

const categoryIcons: Record<ProductCategory, React.FC<React.SVGProps<SVGSVGElement>>> = {
  hamburger: AnimatedBurgerIcon,
  'sandwich-maiale': AnimatedPigIcon,
  'sandwich-pollo': AnimatedChickenIcon,
  veggy: AnimatedVeggyIcon,
  'kids-junior': AnimatedKidsIcon,
  box: AnimatedBoxIcon,
  chips: AnimatedChipsIcon,
  starter: AnimatedStarterIcon,
  dolci: AnimatedDessertIcon,
  drink: AnimatedDrinkIcon,
  salse: () => null, // Salse might not need an icon here
};

const categoryAnimations: Record<ProductCategory, string> = {
  hamburger: 'animate-jiggle',
  'sandwich-maiale': 'animate-pulse-slow',
  'sandwich-pollo': 'animate-pulse-slow',
  veggy: 'animate-pulse-slow',
  'kids-junior': 'animate-jiggle',
  box: 'animate-pulse-slow',
  chips: 'animate-jiggle',
  starter: 'animate-pulse-slow',
  dolci: 'animate-jiggle',
  drink: 'animate-pulse-slow',
  salse: '',
};

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('paneECaffeCart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Could not parse cart from localStorage", error);
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('hamburger');

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    try {
      localStorage.setItem('paneECaffeCart', JSON.stringify(cartItems));
    } catch (error) {
      console.error("Could not save cart to localStorage", error);
    }
  }, [cartItems]);

  const productsByCategory = useMemo(() => {
    return PRODUCTS.reduce((acc, product) => {
      const category = product.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(product);
      return acc;
    }, {} as Record<ProductCategory, Product[]>);
  }, []);

  const orderedCategories = useMemo(() => {
    const order: ProductCategory[] = ['hamburger', 'sandwich-maiale', 'sandwich-pollo', 'veggy', 'kids-junior', 'box', 'chips', 'starter', 'dolci', 'drink'];
    return order.filter(cat => productsByCategory[cat] && productsByCategory[cat].length > 0);
  }, [productsByCategory]);

  useEffect(() => {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveCategory(entry.target.id as ProductCategory);
                }
            });
        },
        { rootMargin: '-25% 0px -75% 0px', threshold: 0 }
    );

    orderedCategories.forEach(cat => {
        const section = sectionRefs.current[cat];
        if (section) {
            observer.observe(section);
        }
    });

    return () => {
        orderedCategories.forEach(cat => {
            const section = sectionRefs.current[cat];
            if (section) {
                observer.unobserve(section);
            }
        });
    };
  }, [orderedCategories]);

  const handleSelectCategory = useCallback((category: ProductCategory | 'contatti') => {
      if (category === 'contatti') {
          document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
          document.getElementById(category)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveCategory(category);
      }
  }, []);

  const handleAddToCart = useCallback((item: Omit<CartItem, 'id' | 'quantity'>, quantity: number) => {
    setCartItems(prevItems => {
        const newItem: CartItem = {
            ...item,
            id: `${item.product.id}-${new Date().getTime()}`,
            quantity: quantity,
        };
        return [...prevItems, newItem];
    });
  }, []);
  
  const handleUpdateCartQuantity = useCallback((itemId: string, newQuantity: number) => {
    setCartItems(prevItems => {
      if (newQuantity <= 0) {
        return prevItems.filter(item => item.id !== itemId);
      }
      return prevItems.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      );
    });
  }, []);

  const handleRemoveFromCart = useCallback((itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleViewDetails = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);
  
  const handleCartClick = useCallback(() => {
    setIsCartOpen(prev => !prev);
  }, []);

  const cartItemCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);
  
  useEffect(() => {
      if (isCartOpen || selectedProduct) {
          document.body.style.overflow = 'hidden';
      } else {
          document.body.style.overflow = 'auto';
      }
      return () => {
          document.body.style.overflow = 'auto';
      };
  }, [isCartOpen, selectedProduct]);

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <Header cartItemCount={cartItemCount} onCartClick={handleCartClick} />
      <main>
        <Hero />
        <CategoryNav
            categories={orderedCategories}
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
        />
        <div className="container mx-auto px-4 py-8 space-y-16">
            {orderedCategories.map(category => {
                const Icon = categoryIcons[category];
                const animationClass = categoryAnimations[category] || '';
                return (
                    <section 
                        key={category} 
                        id={category} 
                        // Fix: The ref callback must not return a value. Wrapped in braces to prevent implicit return.
                        ref={el => { sectionRefs.current[category] = el; }}
                        className="scroll-mt-24"
                    >
                        <h2 className="text-3xl font-bold text-amber-400 mb-6 border-b-2 border-gray-700 pb-2 flex items-center gap-3">
                            {Icon && <Icon className={`h-10 w-10 ${animationClass}`} />}
                            <span>{CATEGORY_LABELS[category]}</span>
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {(productsByCategory[category] || []).map(product => (
                                <ProductCard 
                                    key={product.id} 
                                    product={product} 
                                    onAddToCart={handleAddToCart} 
                                    onViewDetails={handleViewDetails}
                                />
                            ))}
                        </div>
                    </section>
                )
            })}
        </div>
        <ContactInfo />
      </main>
      <Footer />
      {selectedProduct && (
        <ProductModal 
            product={selectedProduct} 
            onClose={handleCloseModal} 
            onAddToCart={handleAddToCart} 
        />
      )}
      <CartModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems} 
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />
    </div>
  );
};

export default App;