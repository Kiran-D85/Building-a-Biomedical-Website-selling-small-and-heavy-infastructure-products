import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function CustomerLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="flex-grow">
        {/* Outlet is where the specific page content will be injected */}
        <Outlet /> 
      </main>
      <Footer />
    </div>
  );
}