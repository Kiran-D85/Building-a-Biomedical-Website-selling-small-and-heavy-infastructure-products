import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { blogPosts } from '@/lib/data';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 py-16 px-4 mb-12">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Medical Tech Insights</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Stay informed with the latest trends, research, and innovations in the biomedical field.</p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <motion.div key={post.id} className="cursor-pointer group" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              <Card className="overflow-hidden border-gray-200 h-full flex flex-col hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="h-56 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-3">
                    <span className="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">{post.title}</h3>
                  <p className="text-gray-600 text-sm">{post.excerpt}</p>
                  <p className="mt-auto pt-4 text-sm font-semibold text-purple-600">Read Article →</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}