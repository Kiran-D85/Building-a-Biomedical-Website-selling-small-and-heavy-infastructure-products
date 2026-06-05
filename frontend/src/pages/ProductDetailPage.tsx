import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, FileText, ArrowRight, ShieldCheck, Truck, Check, Hand } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/data';
// 1. ADD THIS IMPORT
import { useCart } from '@/context/CartContext'; 

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);

  // 2. INITIALIZE THE CART HOOK HERE
  const { addToCart } = useCart();

  // Set default state so the visualizer has a starting point!
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({
    'Color': 'Medical Blue',
    'Size': 'Medium'
  });

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Product Not Found</h1>
        <Button onClick={() => navigate('/products')} className="bg-purple-600 hover:bg-purple-700 text-white">
          Return to Catalog
        </Button>
      </div>
    );
  }

  const handleOptionSelect = (optionName: string, value: string) => {
    setSelectedOptions(prev => ({ ...prev, [optionName]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        
        <button onClick={() => navigate(-1)} className="flex items-center text-gray-600 hover:text-purple-600 font-medium mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Catalog
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row mb-12">
          
          {/* Left Column: Real Photo Visualizer */}
          <div className="md:w-1/2 bg-gray-100 p-8 flex items-center justify-center relative min-h-[400px]">
            
            {product.id === 'd6' ? (
              <div className="w-full h-full min-h-[400px] flex flex-col items-center justify-center bg-white rounded-xl shadow-inner border-2 border-dashed border-gray-200 relative overflow-hidden">
                <span className="absolute top-4 left-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Live Photo Preview</span>
                
                {/* Wrap the image in a div that handles the Size Scaling */}
                <div 
                  className="transition-all duration-500 ease-in-out flex items-center justify-center w-full h-full"
                  style={{
                    transform: `scale(${
                      selectedOptions['Size'] === 'Small' ? 0.85 :
                      selectedOptions['Size'] === 'Large' ? 1.15 :
                      selectedOptions['Size'] === 'Extra Large' ? 1.3 : 1
                    })`
                  }}
                >
                  {/* Read the URL from colorImages, fallback to default if not found */}
                  <img 
                    src={product.colorImages?.[selectedOptions['Color']] || product.image} 
                    alt={`${selectedOptions['Color']} gloves`} 
                    className="max-h-[300px] object-contain drop-shadow-xl transition-opacity duration-300"
                  />
                </div>
              </div>
            ) : (
              /* If it's any other product, just show the standard image */
              <img src={product.image} alt={product.name} className="w-full max-h-[500px] object-cover rounded-xl shadow-md" />
            )}

            <div className="absolute top-6 left-6 z-10">
              {product.orderType === 'DIRECT' ? (
                <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">In Stock</span>
              ) : (
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">Consultation Required</span>
              )}
            </div>
          </div>

          {/* Right Column: Primary Details & Buy Box */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
            <span className="text-sm font-bold text-purple-600 uppercase tracking-widest mb-2">{product.category}</span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
            
            <div className="mb-6 pb-6 border-b border-gray-100">
              {product.orderType === 'DIRECT' ? (
                <span className="text-4xl font-black text-gray-900">${product.price}</span>
              ) : (
                <span className="text-lg font-medium text-gray-500">Pricing configured to institutional requirements.</span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

            {/* Product Options (Sizes, Colors, etc.) */}
            {product.options && product.options.map((option) => (
              <div key={option.name} className="mb-6">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">{option.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {option.values.map(val => (
                    <button
                      key={val}
                      onClick={() => handleOptionSelect(option.name, val)}
                      className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors ${
                        selectedOptions[option.name] === val 
                        ? 'bg-purple-600 text-white border-purple-600 shadow-md' 
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="grid grid-cols-2 gap-4 mb-8 mt-auto">
              <div className="flex items-center text-sm text-gray-600"><ShieldCheck className="h-5 w-5 text-purple-500 mr-2" /> Medical Grade</div>
              <div className="flex items-center text-sm text-gray-600"><Truck className="h-5 w-5 text-purple-500 mr-2" /> Global Shipping</div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {product.orderType === 'DIRECT' ? (
                <Button 
                  className="flex-1 bg-green-600 text-white hover:bg-green-700 h-14 text-lg shadow-lg" 
                  onClick={() => addToCart({ id: product.id, name: product.name, price: product.price!, image: product.image })}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" /> Add to Cart
                </Button>
              ) : (
                <Button className="flex-1 bg-purple-600 text-white hover:bg-purple-700 h-14 text-lg shadow-lg" asChild>
                 <Link to={`/quote/${product.id}`}>Request Quote <ArrowRight className="h-5 w-5 ml-2" /></Link>
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Section: Features & Specifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {product.features && (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Key Features</h3>
              <ul className="space-y-4">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-3 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.specifications && (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Technical Specifications</h3>
              <div className="divide-y border-t border-b">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="py-3 flex justify-between">
                    <span className="text-gray-600 font-medium w-1/3">{key}</span>
                    <span className="text-gray-900 text-right w-2/3">{value}</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-6 text-purple-600 border-purple-200 hover:bg-purple-50">
                <FileText className="h-4 w-4 mr-2" /> Download Full Spec Sheet (PDF)
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}