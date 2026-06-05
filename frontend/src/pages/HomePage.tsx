import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { products, categories } from '@/lib/data';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div>
      <section className="relative pt-32 pb-32 px-4 overflow-hidden bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
        <div className="container mx-auto text-center max-w-4xl relative z-10">
          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight drop-shadow-sm"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          >
            VRS Biomedical Solutions – <br/> Healthcare Excellence
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto font-light"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          >
            Providing cutting-edge diagnostic equipment, laboratory consumables, and biomedical devices to healthcare professionals worldwide
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/products">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-50 text-lg px-8 py-6 rounded-lg font-semibold shadow-lg border-none">
                Explore Products
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-purple-600 text-lg px-8 py-6 rounded-lg font-semibold shadow-lg">
                Contact Sales
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-purple-600 mb-4 tracking-tight">Our Products</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Comprehensive range of biomedical products designed for precision</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 ${selectedCategory === category.id ? 'bg-purple-600 text-white hover:bg-purple-700' : 'text-gray-700'}`}
                >
                  <Icon className="h-4 w-4" /> {category.name}
                </Button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <motion.div key={product.id} className="group" initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}>
                <Card className="overflow-hidden h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-purple-400">
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                    <Button variant="outline" className="w-full group/btn text-purple-600 border-purple-200 hover:bg-purple-50" asChild>
                      <Link to={`/product/${product.id}`}>
                        View Details <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}