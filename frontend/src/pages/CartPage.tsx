import React, { useState } from 'react';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
// 1. Import your newly created Checkout Component
import CheckoutComponent from '../components/checkoutComponent';

// Mock data: This simulates what the cart state looks like after a user adds products
const initialCartData = [
  { _id: '60d5ecb54b321a001f8e4e1a', name: 'Premium Lab Coat', quantity: 2, price: 45 },
  { _id: '60d5ecb54b321a001f8e4e1b', name: 'Nitrile Gloves (Box of 100)', quantity: 5, price: 15 }
];

export default function CartPage() {
  // 2. The state holding the items currently in the user's cart
  // (In a full app, you might fetch this from React Context or Redux instead of local state)
  const [cartItems, setCartItems] = useState(initialCartData);

  // Quick helper function to remove an item if the user changes their mind
  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item._id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Link to="/products" className="inline-flex items-center text-gray-500 hover:text-purple-600 font-medium mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" /> Continue Shopping
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- LEFT SIDE: The List of Items --- */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <p className="text-gray-500">Your cart is currently empty.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item._id} className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                  <p className="text-gray-500 mt-1">Quantity: {item.quantity} × ${item.price}</p>
                </div>
                <div className="flex items-center gap-6">
                  <p className="font-bold text-xl text-gray-900">${item.price * item.quantity}</p>
                  <button onClick={() => removeItem(item._id)} className="text-red-400 hover:text-red-600 transition-colors">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* --- RIGHT SIDE: The Checkout Component --- */}
        <div className="lg:col-span-1">
          {/* 3. Render the component and pass the 'cartItems' state as a prop! */}
          <CheckoutComponent cartItems={cartItems} />
        </div>

      </div>
    </div>
  );
}