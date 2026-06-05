import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { products, categories } from '@/lib/data';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addToCart } = useCart();

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Equipment Catalog</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">Browse our complete selection of industry-leading biomedical devices, diagnostic tools, and daily lab consumables.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'ghost'}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id ? 'bg-purple-600 text-white hover:bg-purple-700' : 'text-gray-600'}
              >
                <Icon className="h-4 w-4 mr-2" /> {category.name}
              </Button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <motion.div key={product.id} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              <Card className="overflow-hidden h-full flex flex-col hover:shadow-xl transition-shadow border-gray-200">
                <div className="relative h-64 overflow-hidden bg-gray-100 border-b border-gray-100">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  
                  {/* Badge showing order type logic */}
                  <div className="absolute top-4 right-4">
                    {product.orderType === 'DIRECT' ? (
                      <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        In Stock
                      </span>
                    ) : (
                      <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        Consultation Required
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  {/* Category & Price Row */}
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">
                      {product.category}
                    </span>
                    {/* Only show price if it's a Direct Order item */}
                    {product.orderType === 'DIRECT' && (
                      <span className="text-xl font-bold text-gray-900">
                        ${product.price}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-6 flex-grow">{product.description}</p>
                  
                  {/* Action Buttons Row */}
                  <div className="flex gap-2 mt-auto">
                    
                    {/* UPDATED SPECS BUTTON */}
                    <Button variant="outline" className="flex-1 text-gray-700 border-gray-300 hover:bg-gray-50" asChild>
                      <Link to={`/product/${product.id}`}>
                        <FileText className="h-4 w-4 mr-2" /> Specs
                      </Link>
                    </Button>
                    
                    {/* Hybrid Logic Buttons */}
                    {product.orderType === 'DIRECT' ? (
                      <Button className="flex-1 bg-green-600 text-white hover:bg-green-700 shadow-md" onClick={() => addToCart({ id: product.id, name: product.name, price: product.price!, image: product.image })}
>
                        <ShoppingCart className="h-4 w-4 mr-2" /> Add
                      </Button>
                    ) : (
                      <Button className="flex-1 bg-purple-600 text-white hover:bg-purple-700 shadow-md" asChild>
                        <Link to={`/quote/${product.id}`}>Quote <ArrowRight className="h-4 w-4 ml-2" /></Link>
                      </Button>
                    )}
                    
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}