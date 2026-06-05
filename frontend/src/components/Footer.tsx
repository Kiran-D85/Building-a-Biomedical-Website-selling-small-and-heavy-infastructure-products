import React from 'react';
import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-12 px-4 mt-auto">
      <div className="container mx-auto text-center md:text-left grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
            <Activity className="h-6 w-6 text-purple-400" />
            <span className="text-xl font-bold text-white">VRS Biomedical</span>
          </div>
          <p className="text-sm text-gray-400">Leading provider of biomedical equipment and solutions.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-purple-400">Home</Link></li>
            <li><Link to="/products" className="hover:text-purple-400">Products</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/contact" className="hover:text-purple-400">Contact Sales</Link></li>
            <li>info@vrsbiomedical.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
        &copy; 2026 VRS Biomedical Solutions. All rights reserved.
      </div>
    </footer>
  );
}