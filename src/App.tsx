/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef } from 'react';
import { 
  Search, 
  ShoppingCart, 
  Settings, 
  LogIn, 
  Plus, 
  X, 
  MessageCircle, 
  Trash2, 
  LayoutDashboard,
  LogOut,
  ChevronRight,
  Zap,
  ChevronLeft,
  Upload,
  Link as LinkIcon,
  Check,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_PRODUCTS, Product } from './types';
import { STORE_CONFIG } from './config';

// --- Constants ---
const WHATSAPP_NUMBER = STORE_CONFIG.whatsappNumber;

// --- Components ---

const Header = ({ 
  onOpenAdmin, 
  onOpenCart, 
  cartCount 
}: { 
  onOpenAdmin: () => void; 
  onOpenCart: () => void;
  cartCount: number;
}) => (
  <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3 flex items-center justify-between">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white">
        <Zap size={20} fill="currentColor" />
      </div>
      <h1 className="text-xl font-bold tracking-tight text-gray-900">RC TOY CLUB</h1>
    </div>
    <div className="flex items-center gap-4 text-gray-500">
      <button onClick={onOpenAdmin} className="hover:text-orange-500 transition-colors">
        <LogIn size={22} />
      </button>
      <button onClick={onOpenAdmin} className="hover:text-orange-500 transition-colors">
        <Settings size={22} />
      </button>
      <button onClick={onOpenCart} className="hover:text-orange-500 transition-colors relative">
        <ShoppingCart size={22} />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </header>
);

const Hero = () => (
  <div className="px-4 py-6">
    <div className="bg-neutral-900 rounded-3xl p-8 text-white relative overflow-hidden">
      <div className="relative z-10">
        <h2 className="text-3xl font-bold leading-tight mb-2">
          UP TO 50% OFF<br />ON TRENDING TOYS
        </h2>
        <p className="text-gray-400 text-sm mb-6 max-w-[200px]">
          Premium RC Drones & Toys at Unbeatable Prices
        </p>
        <div className="flex gap-2">
          <span className="bg-orange-500/20 text-orange-500 text-[10px] font-bold px-3 py-1 rounded-full border border-orange-500/30">
            LIMITED TIME
          </span>
          <span className="bg-white/10 text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/20">
            FREE DELIVERY
          </span>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-orange-500/20 to-transparent rounded-full blur-3xl -mr-20 -mt-20"></div>
    </div>
  </div>
);

const WhatsAppButton = () => (
  <a 
    href={`https://wa.me/${WHATSAPP_NUMBER}`} 
    target="_blank" 
    rel="noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
  >
    <MessageCircle size={28} fill="currentColor" />
  </a>
);

// --- Image Slider Component ---
const ImageSlider = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) return null;

  return (
    <div className="relative h-80 group">
      <AnimatePresence mode="wait">
        <motion.img 
          key={currentIndex}
          src={images[currentIndex]} 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
        />
      </AnimatePresence>
      
      {images.length > 1 && (
        <>
          <button 
            onClick={(e) => { e.stopPropagation(); setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1)); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1)); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1.5 rounded-full transition-all ${idx === currentIndex ? 'w-6 bg-emerald-500' : 'w-1.5 bg-white/50'}`}
              ></div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  // Load products from localStorage if they exist, otherwise use INITIAL_PRODUCTS
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('rc_toy_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Only use saved products if the array is not empty
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error("Failed to parse saved products", e);
      }
    }
    return INITIAL_PRODUCTS;
  });

  // Save products to localStorage whenever they change
  React.useEffect(() => {
    localStorage.setItem('rc_toy_products', JSON.stringify(products));
  }, [products]);

  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminCredentials, setAdminCredentials] = useState({ username: '', password: '' });
  
  // Checkout State
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name: '', address: '' });
  const [checkoutItems, setCheckoutItems] = useState<{ product: Product; quantity: number }[]>([]);

  // Admin Editing State
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = ['ALL', 'WITHOUT CAMERA', 'WITH CAMERA', 'BATTERIES'];

  const filteredProducts = useMemo(() => {
    const filtered = products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'ALL' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });

    // Sort: Sold out items to the bottom
    return [...filtered].sort((a, b) => {
      if (a.isSoldOut === b.isSoldOut) return 0;
      return a.isSoldOut ? 1 : -1;
    });
  }, [products, searchQuery, activeCategory]);

  const addToCart = (product: Product) => {
    if (product.isSoldOut) return;
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const startCheckout = (items: { product: Product; quantity: number }[]) => {
    setCheckoutItems(items);
    setIsCheckoutModalOpen(true);
  };

  const handleWhatsAppCheckout = () => {
    if (!customerInfo.name || !customerInfo.address) {
      alert('Please enter your name and address');
      return;
    }

    const message = `*New Order from ${STORE_CONFIG.storeName}*\n\n` +
      `*Customer Details:*\n` +
      `Name: ${customerInfo.name}\n` +
      `Address: ${customerInfo.address}\n\n` +
      `*Items:*\n` +
      checkoutItems.map(item => `- ${item.product.name} (x${item.quantity}): ${STORE_CONFIG.currencySymbol}${item.product.price * item.quantity}`).join('\n') +
      `\n\n*Total Amount: ${STORE_CONFIG.currencySymbol}${checkoutItems.reduce((sum, i) => sum + (i.product.price * i.quantity), 0)}*\n\n` +
      `Please confirm my order.`;
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    setIsCheckoutModalOpen(false);
    if (checkoutItems.length === cart.length) setCart([]); // Clear cart if full checkout
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminCredentials.username === STORE_CONFIG.adminUsername && adminCredentials.password === STORE_CONFIG.adminPassword) {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials (check config.ts)');
    }
  };

  const saveProduct = () => {
    if (!editingProduct?.name || !editingProduct?.price) return;
    
    if (editingProduct.id) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? (editingProduct as Product) : p));
    } else {
      const newProduct: Product = {
        ...editingProduct as Product,
        id: Date.now().toString(),
        images: editingProduct.images || ["https://picsum.photos/seed/new/400/400"],
        isSoldOut: editingProduct.isSoldOut || false,
        category: editingProduct.category || "WITH CAMERA"
      };
      setProducts(prev => [newProduct, ...prev]);
    }
    setEditingProduct(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setEditingProduct(prev => ({
          ...prev,
          images: [...(prev?.images || []), base64String].slice(0, 5)
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      <Header 
        onOpenAdmin={() => setIsAdminOpen(true)} 
        onOpenCart={() => setIsCartOpen(true)} 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
      />

      <main className="max-w-md mx-auto">
        <Hero />

        {/* Flash Deals Section - Now shows Trending Products */}
        <div className="px-4 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap size={18} className="text-orange-500" fill="currentColor" />
              <h3 className="font-bold uppercase tracking-wider text-sm">Flash Deals</h3>
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Limited Offers</span>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {products.filter(p => p.isTrending).map(p => (
              <div key={p.id} onClick={() => setSelectedProduct(p)} className="min-w-[280px] bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative cursor-pointer">
                <img src={p.images[0]} alt={p.name} className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-3 right-3 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <TrendingUp size={10} /> TRENDING
                </div>
                {p.discount && (
                  <div className="absolute top-3 left-3 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                    -{p.discount}%
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Search & Filters */}
        <div className="px-4 mb-6">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search for your favorite toy..."
              className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-2xl text-[11px] font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat 
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                    : 'bg-white text-gray-500 border border-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="px-4 grid grid-cols-2 gap-4">
          {filteredProducts.map(product => (
            <motion.div 
              layoutId={`product-${product.id}`}
              key={product.id} 
              onClick={() => setSelectedProduct(product)}
              className={`bg-white rounded-3xl p-3 shadow-sm border border-gray-100 cursor-pointer relative ${product.isSoldOut ? 'opacity-75 grayscale-[0.5]' : ''}`}
            >
              {product.isTrending && (
                <div className="absolute top-4 left-4 z-10 bg-orange-500 text-white p-1.5 rounded-lg shadow-lg">
                  <TrendingUp size={12} />
                </div>
              )}
              <div className="relative mb-3">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full aspect-square object-cover rounded-2xl" 
                  referrerPolicy="no-referrer"
                />
                {product.isSoldOut && (
                  <div className="absolute inset-0 bg-black/5 rounded-2xl flex items-center justify-center">
                    <div className="bg-red-500 text-white text-[8px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                      Sold Out
                    </div>
                  </div>
                )}
              </div>
              <h4 className="font-bold text-sm mb-1 truncate">{product.name}</h4>
              <p className="text-[10px] text-gray-400 mb-2">{product.category.toLowerCase().replace('_', ' ')}</p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-lg">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-[10px] text-gray-400 line-through ml-1">₹{product.originalPrice}</span>
                  )}
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                  disabled={product.isSoldOut}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                    product.isSoldOut 
                    ? 'bg-gray-100 text-gray-300' 
                    : 'bg-emerald-50 text-emerald-500 hover:bg-emerald-500 hover:text-white'
                  }`}
                >
                  <Plus size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <WhatsAppButton />

      {/* Checkout Info Modal */}
      <AnimatePresence>
        {isCheckoutModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white w-full max-w-sm rounded-[32px] p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Shipping Details</h3>
                <button onClick={() => setIsCheckoutModalOpen(false)} className="text-gray-400"><X size={24} /></button>
              </div>
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name"
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    value={customerInfo.name}
                    onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Delivery Address</label>
                  <textarea 
                    placeholder="Enter your full address"
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 h-32 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    value={customerInfo.address}
                    onChange={e => setCustomerInfo({...customerInfo, address: e.target.value})}
                  />
                </div>
              </div>
              <button 
                onClick={handleWhatsAppCheckout}
                className="w-full bg-[#25D366] text-white py-5 rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-green-500/20"
              >
                <MessageCircle size={20} fill="currentColor" />
                Confirm & Order
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
            onClick={() => setIsCartOpen(false)}
          >
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="bg-white w-full max-w-sm h-full flex flex-col shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingCart size={24} className="text-orange-500" />
                  <h2 className="text-xl font-bold">Your Cart</h2>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-gray-400">
                    <ShoppingCart size={64} className="mb-4 opacity-20" />
                    <p className="font-medium">Your cart is empty</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="mt-4 text-orange-500 font-bold text-sm"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.product.id} className="flex gap-4">
                      <img src={item.product.images[0]} className="w-20 h-20 rounded-2xl object-cover" />
                      <div className="flex-1">
                        <h4 className="font-bold text-sm mb-1">{item.product.name}</h4>
                        <p className="text-xs text-gray-400 mb-3">₹{item.product.price}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center bg-gray-50 rounded-lg p-1">
                            <button onClick={() => updateCartQuantity(item.product.id, -1)} className="w-6 h-6 flex items-center justify-center text-gray-500">-</button>
                            <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => updateCartQuantity(item.product.id, 1)} className="w-6 h-6 flex items-center justify-center text-gray-500">+</button>
                          </div>
                          <button onClick={() => removeFromCart(item.product.id)} className="text-red-400 hover:text-red-600">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="text-2xl font-bold">₹{cartTotal}</span>
                  </div>
                  <button 
                    onClick={() => startCheckout(cart)}
                    className="w-full bg-[#25D366] text-white py-5 rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-green-500/20"
                  >
                    <MessageCircle size={20} fill="currentColor" />
                    Buy via WhatsApp
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div 
              layoutId={`product-${selectedProduct.id}`}
              className="bg-white w-full max-w-md rounded-[40px] overflow-hidden relative"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-900 shadow-lg"
              >
                <X size={20} />
              </button>
              
              <ImageSlider images={selectedProduct.images} />

              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-2">
                    <span className="bg-emerald-50 text-emerald-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {selectedProduct.category}
                    </span>
                    {selectedProduct.isSoldOut && (
                      <span className="bg-red-50 text-red-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        Sold Out
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold block">₹{selectedProduct.price}</span>
                    {selectedProduct.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">₹{selectedProduct.originalPrice}</span>
                    )}
                  </div>
                </div>

                <h2 className="text-2xl font-bold mb-4">{selectedProduct.name}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  {selectedProduct.description}
                </p>

                <div className="flex gap-4">
                  <button 
                    disabled={selectedProduct.isSoldOut}
                    onClick={() => {
                      startCheckout([{ product: selectedProduct, quantity: 1 }]);
                    }}
                    className={`flex-1 py-5 rounded-2xl font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                      selectedProduct.isSoldOut 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : 'bg-[#25D366] text-white hover:bg-[#128C7E] shadow-xl shadow-green-500/10'
                    }`}
                  >
                    <MessageCircle size={18} fill="currentColor" />
                    Buy Now
                  </button>
                  <button 
                    disabled={selectedProduct.isSoldOut}
                    onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); setIsCartOpen(true); }}
                    className={`p-5 rounded-2xl transition-all ${
                      selectedProduct.isSoldOut 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : 'bg-neutral-900 text-white hover:bg-black'
                    }`}
                  >
                    <ShoppingCart size={24} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin Dashboard Modal */}
      <AnimatePresence>
        {isAdminOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-white flex flex-col"
          >
            <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Settings className="text-gray-900" size={24} />
                <h2 className="text-xl font-bold">Seller Dashboard</h2>
              </div>
              <div className="flex items-center gap-4">
                {isLoggedIn && (
                  <button onClick={() => setIsLoggedIn(false)} className="text-gray-400 hover:text-red-500">
                    <LogOut size={22} />
                  </button>
                )}
                <button onClick={() => setIsAdminOpen(false)} className="text-gray-900">
                  <X size={24} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {!isLoggedIn ? (
                <div className="max-w-sm mx-auto mt-20 text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
                    <LogIn size={32} className="text-gray-300" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Admin Access Required</h3>
                  <p className="text-gray-400 text-sm mb-8">Please enter your admin credentials to manage your shop settings.</p>
                  
                  <form onSubmit={handleLogin} className="space-y-4">
                    <input 
                      type="text" 
                      placeholder="Username"
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                      value={adminCredentials.username}
                      onChange={e => setAdminCredentials({...adminCredentials, username: e.target.value})}
                    />
                    <input 
                      type="password" 
                      placeholder="Password"
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                      value={adminCredentials.password}
                      onChange={e => setAdminCredentials({...adminCredentials, password: e.target.value})}
                    />
                    <button className="w-full bg-neutral-900 text-white py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-black transition-all">
                      Unlock Dashboard
                    </button>
                  </form>
                </div>
              ) : (
                <div className="max-w-md mx-auto space-y-8">
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Total Products</p>
                      <p className="text-3xl font-bold">{products.length}</p>
                    </div>
                    <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Trending</p>
                      <p className="text-3xl font-bold">{products.filter(p => p.isTrending).length}</p>
                    </div>
                  </div>

                  {/* Export Data Button */}
                  <div className="bg-orange-50 rounded-3xl p-6 border border-orange-100">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle size={18} className="text-orange-500" />
                      <h4 className="font-bold text-sm">Save Changes for Customers</h4>
                    </div>
                    <p className="text-xs text-gray-500 mb-4">
                      Changes you make here are only saved on <strong>your browser</strong>. 
                      To show these products to your customers, follow these steps:
                    </p>
                    <ol className="text-[10px] text-gray-600 list-decimal pl-4 space-y-1 mb-4">
                      <li>Add/Remove all your products here.</li>
                      <li>Click the button below to copy the data.</li>
                      <li>Open <strong>src/types.ts</strong> in your code.</li>
                      <li>Replace <strong>INITIAL_PRODUCTS</strong> with the copied text.</li>
                      <li>Re-upload your site to Netlify.</li>
                    </ol>
                    <button 
                      onClick={() => {
                        if (products.length === 0) {
                          alert('No products to copy! Add some products first.');
                          return;
                        }
                        const data = JSON.stringify(products, null, 2);
                        navigator.clipboard.writeText(data);
                        alert('Product data copied to clipboard! Now paste it into INITIAL_PRODUCTS in src/types.ts');
                      }}
                      className="w-full bg-white border border-orange-200 text-orange-600 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-orange-100 transition-all"
                    >
                      Copy Products JSON
                    </button>
                    <button 
                      onClick={() => {
                        if (confirm('This will delete all your current changes and restore the original drone list. Continue?')) {
                          setProducts(INITIAL_PRODUCTS);
                          localStorage.removeItem('rc_toy_products');
                        }
                      }}
                      className="w-full mt-2 bg-gray-50 border border-gray-200 text-gray-400 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-gray-100 transition-all"
                    >
                      Reset to Default Products
                    </button>
                  </div>

                  {/* Add/Edit Form */}
                  <AnimatePresence>
                    {editingProduct && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white border-2 border-orange-100 rounded-[32px] p-6 shadow-xl shadow-orange-500/5 space-y-6"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold text-lg">{editingProduct.id ? 'Edit Product' : 'Add New Product'}</h3>
                          <button onClick={() => setEditingProduct(null)} className="text-gray-400"><X size={20} /></button>
                        </div>

                        <div className="space-y-4">
                          <input 
                            type="text" 
                            placeholder="Product Name"
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4"
                            value={editingProduct.name || ''}
                            onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                          />
                          
                          <div className="grid grid-cols-2 gap-4">
                            <input 
                              type="number" 
                              placeholder="Price (₹)"
                              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4"
                              value={editingProduct.price || ''}
                              onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                            />
                            <input 
                              type="number" 
                              placeholder="Original Price (₹)"
                              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4"
                              value={editingProduct.originalPrice || ''}
                              onChange={e => setEditingProduct({...editingProduct, originalPrice: Number(e.target.value)})}
                            />
                          </div>

                          <select 
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4"
                            value={editingProduct.category || "WITH CAMERA"}
                            onChange={e => setEditingProduct({...editingProduct, category: e.target.value as any})}
                          >
                            {categories.filter(c => c !== 'ALL').map(c => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>

                          <textarea 
                            placeholder="Description"
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 h-24"
                            value={editingProduct.description || ''}
                            onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                          />

                          {/* Image Management */}
                          <div className="space-y-3">
                            <p className="text-xs font-bold text-gray-400 uppercase">Photos (Up to 5)</p>
                            <div className="flex gap-2 overflow-x-auto pb-2">
                              {editingProduct.images?.map((img, idx) => (
                                <div key={idx} className="relative min-w-[64px] h-16 rounded-lg overflow-hidden border border-gray-100">
                                  <img src={img} className="w-full h-full object-cover" />
                                  <button 
                                    onClick={() => setEditingProduct({
                                      ...editingProduct, 
                                      images: editingProduct.images?.filter((_, i) => i !== idx)
                                    })}
                                    className="absolute top-0 right-0 bg-red-500 text-white p-0.5"
                                  >
                                    <X size={12} />
                                  </button>
                                </div>
                              ))}
                              {(editingProduct.images?.length || 0) < 5 && (
                                <div className="flex gap-2">
                                  <button 
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-16 h-16 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:text-orange-500 hover:border-orange-200 transition-colors"
                                  >
                                    <Upload size={16} />
                                    <span className="text-[8px] font-bold mt-1">UPLOAD</span>
                                  </button>
                                  <button 
                                    onClick={() => {
                                      const url = prompt('Enter Image URL:');
                                      if (url) setEditingProduct({
                                        ...editingProduct, 
                                        images: [...(editingProduct.images || []), url].slice(0, 5)
                                      });
                                    }}
                                    className="w-16 h-16 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:text-orange-500 hover:border-orange-200 transition-colors"
                                  >
                                    <LinkIcon size={16} />
                                    <span className="text-[8px] font-bold mt-1">URL</span>
                                  </button>
                                </div>
                              )}
                            </div>
                            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                          </div>

                          {/* Toggles - Now Mutually Exclusive */}
                          <div className="flex gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input 
                                type="radio" 
                                name="status"
                                className="w-5 h-5 accent-orange-500"
                                checked={editingProduct.isSoldOut || false}
                                onChange={e => setEditingProduct({...editingProduct, isSoldOut: e.target.checked, isTrending: false})}
                              />
                              <span className="text-sm font-medium">Sold Out</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input 
                                type="radio" 
                                name="status"
                                className="w-5 h-5 accent-orange-500"
                                checked={editingProduct.isTrending || false}
                                onChange={e => setEditingProduct({...editingProduct, isTrending: e.target.checked, isSoldOut: false})}
                              />
                              <span className="text-sm font-medium">Trending</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input 
                                type="radio" 
                                name="status"
                                className="w-5 h-5 accent-orange-500"
                                checked={!editingProduct.isTrending && !editingProduct.isSoldOut}
                                onChange={() => setEditingProduct({...editingProduct, isTrending: false, isSoldOut: false})}
                              />
                              <span className="text-sm font-medium">Normal</span>
                            </label>
                          </div>
                        </div>

                        <button 
                          onClick={saveProduct}
                          className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold uppercase tracking-widest shadow-lg shadow-orange-500/20"
                        >
                          Save Product
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold">Product Inventory</h3>
                      {!editingProduct && (
                        <button 
                          onClick={() => setEditingProduct({})}
                          className="text-emerald-500 text-sm font-bold flex items-center gap-1"
                        >
                          <Plus size={16} /> Add New
                        </button>
                      )}
                    </div>
                    <div className="space-y-4">
                      {products.map(product => (
                        <div key={product.id} className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                          <img 
                            src={product.images[0]} 
                            alt={product.name} 
                            className="w-16 h-16 rounded-xl object-cover" 
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm truncate">{product.name}</h4>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-500">₹{product.price}</span>
                              {product.isTrending && <TrendingUp size={10} className="text-orange-500" />}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {product.isSoldOut && (
                              <span className="bg-red-50 text-red-500 text-[8px] font-bold px-2 py-1 rounded-full uppercase">Sold Out</span>
                            )}
                            <button 
                              onClick={() => setEditingProduct(product)}
                              className="p-2 text-gray-300 hover:text-orange-500"
                            >
                              <Settings size={18} />
                            </button>
                            <button 
                              onClick={() => {
                                if (confirm('Delete this product?')) {
                                  setProducts(prev => prev.filter(p => p.id !== product.id));
                                }
                              }}
                              className="p-2 text-gray-300 hover:text-red-500"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
