import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShoppingCart, X, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import CheckoutComponent from './checkoutComponent'; 

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const { items, cartCount, cartTotal, updateQuantity, removeFromCart } = useCart();

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutModalOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center space-x-2">
            <Activity className="h-8 w-8 text-purple-600" />
            <span className="text-xl font-bold text-gray-900">VRS Biomedical Solutions</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-purple-600">Home</Link>
            <Link to="/products" className="text-sm font-medium text-gray-600 hover:text-purple-600">Products</Link>
            <Link to="/case-studies" className="text-sm font-medium text-gray-600 hover:text-purple-600">Case Studies</Link>
            <Link to="/contact" className="text-sm font-medium text-gray-600 hover:text-purple-600">Contact</Link>
          </nav>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button onClick={() => setIsCartOpen(!isCartOpen)} className="relative p-2 text-gray-600 hover:text-purple-600 transition-colors">
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
              {isCartOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 flex flex-col max-h-[500px]">
                  <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
                    <h3 className="font-bold text-gray-900">Your Cart ({cartCount})</h3>
                    <button onClick={() => setIsCartOpen(false)}><X className="h-5 w-5 text-gray-500 hover:text-gray-900" /></button>
                  </div>
                  <div className="flex-grow overflow-y-auto p-4 space-y-4">
                    {items.length === 0 ? (
                      <p className="text-center text-gray-500 py-6">Your cart is empty.</p>
                    ) : (
                      items.map(item => (
                        <div key={item.id} className="flex gap-4">
                          <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md border" />
                          <div className="flex-1">
                            <h4 className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                            <p className="text-sm text-purple-600 font-semibold">${item.price}</p>
                            <div className="flex items-center mt-2 border rounded-md w-fit">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-gray-100"><Minus className="h-3 w-3" /></button>
                              <span className="px-2 text-sm font-medium">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-gray-100"><Plus className="h-3 w-3" /></button>
                            </div>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500"><X className="h-5 w-5" /></button>
                        </div>
                      ))
                    )}
                  </div>
                  {items.length > 0 && (
                    <div className="p-4 bg-gray-50 border-t">
                      <div className="flex justify-between mb-4">
                        <span className="font-bold text-gray-600">Total:</span>
                        <span className="font-bold text-gray-900">${cartTotal.toFixed(2)}</span>
                      </div>
                      <Button onClick={handleProceedToCheckout} className="w-full bg-green-600 hover:bg-green-700 text-white">
                        Proceed to Checkout
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
            <Button className="hidden md:flex bg-gray-900 hover:bg-gray-800 text-white" asChild>
              <Link to="/contact">Get Quote</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* THE CHECKOUT POP-UP MODAL */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsCheckoutModalOpen(false)}
              className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 transition-colors z-10"
            >
              <X className="h-5 w-5" />
            </button>
            <CheckoutComponent cartItems={items.map(item => ({ ...item, _id: item.id }))} />
          </div>
        </div>
      )}
    </>
  );
}