import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { caseStudies } from '@/lib/data';

export default function CaseStudiesPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Client Success Stories</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">Discover how leading healthcare facilities are transforming patient care with VRS Biomedical Solutions.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 space-y-16">
        {caseStudies.map((study, index) => (
          <motion.div key={study.id} initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}>
            
            {/* 1. ENTIRE CARD IS NOW CLICKABLE WITH A LIFT EFFECT */}
            <Card 
              onClick={() => navigate(`/case-study/${study.id}`)}
              className="overflow-hidden border-0 shadow-xl rounded-2xl flex flex-col md:flex-row hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
            >
              
              {/* Image Section */}
              <div className={`md:w-1/2 h-80 md:h-auto overflow-hidden order-1 ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                <img 
                  src={study.image} 
                  alt={study.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>

              {/* Text Section */}
              <div className={`md:w-1/2 p-8 md:p-12 flex flex-col justify-center order-2 ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                <p className="text-sm font-bold text-pink-600 mb-2 uppercase tracking-wider">{study.client}</p>
                
                <h3 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">
                  {study.title}
                </h3>

                <p className="text-lg text-gray-600 mb-8">{study.summary}</p>
                
                <div className="space-y-3 mb-8">
                  {study.results.slice(0, 2).map((result, idx) => (
                    <div key={idx} className="flex items-center text-gray-700">
                      <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 shrink-0" />
                      <span>{result}</span>
                    </div>
                  ))}
                </div>

                {/* 2. VISUAL INDICATOR (Looks like a button, acts like part of the card) */}
                <div className="w-fit border-2 border-purple-100 text-purple-600 group-hover:bg-purple-50 group-hover:border-purple-200 px-5 py-2.5 rounded-md font-semibold flex items-center transition-all duration-300">
                  Read Full Case Study <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>

              </div>
            </Card>

          </motion.div>
        ))}
      </div>
    </div>
  );
}