import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, Loader2 } from 'lucide-react';

export default function QuoteRequestPage() {
  const { id } = useParams();
  
  // NOTE: If you are fetching your product from a database or a local 'data.ts' file, 
  // replace this mock object with your actual product lookup logic!
  const product = {
    name: "Automated Hematology Analyzer",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=1000",
  };

  // --- FORM STATES ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // State for the Radio Buttons
  const [config, setConfig] = useState<Record<string, string>>({});
  
  // UI States
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // --- HANDLERS ---
  const handleConfigChange = (category: string, value: string) => {
    setConfig(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: product?.name,
          clientName: formData.name,
          clientEmail: formData.email,
          clientPhone: formData.phone,
          configuration: config, // <--- SENDS THE RADIO CHOICES!
          message: formData.message
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert("Failed to submit request. Please try again.");
      }
    } catch (error) {
      console.error("Connection Error:", error);
      alert("Could not connect to the server.");
    } finally {
      setIsSending(false);
    }
  };

  // --- SUCCESS SCREEN ---
  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center border border-gray-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Request Sent!</h2>
          <p className="text-gray-600 mb-8">
            Thank you, {formData.name}. We have received your configuration requirements for the {product.name}. Our team will review your request and send an official PDF proposal to your email shortly.
          </p>
          <Link to="/products" className="inline-flex items-center text-purple-600 font-bold hover:text-purple-800 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" /> Return to Catalog
          </Link>
        </div>
      </div>
    );
  }

  // --- MAIN FORM UI ---
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Link to={`/product/${id}`} className="inline-flex items-center text-gray-500 hover:text-purple-600 font-medium mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Product
      </Link>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col lg:flex-row">
        
        {/* LEFT SIDE: Product Summary */}
        <div className="lg:w-1/3 bg-slate-900 text-white p-10 flex flex-col relative overflow-hidden">
          <div className="relative z-10">
            <span className="text-purple-400 font-bold tracking-wider text-sm mb-4 block">QUOTATION REQUEST</span>
            <h1 className="text-4xl font-bold mb-8 leading-tight">{product.name}</h1>
            <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
              <img src={product.image} alt={product.name} className="w-full h-auto object-cover opacity-90" />
            </div>
          </div>
          {/* Decorative background blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
        </div>

        {/* RIGHT SIDE: The Form */}
        <div className="lg:w-2/3 p-10">
          <form onSubmit={handleSubmit}>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Configure Your Requirements</h2>

            {/* --- CONFIGURATION SECTION --- */}
            
            {/* 1. Throughput Capacity */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Throughput Capacity</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`border-2 rounded-xl p-4 flex items-center cursor-pointer transition-all ${config['Throughput Capacity'] === '60 Samples / Hour' ? 'border-purple-600 bg-purple-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" name="throughput" className="w-5 h-5 text-purple-600 mr-3 focus:ring-purple-500"
                    checked={config['Throughput Capacity'] === '60 Samples / Hour'}
                    onChange={() => handleConfigChange('Throughput Capacity', '60 Samples / Hour')}
                  />
                  <span className="font-semibold text-gray-900">60 Samples / Hour</span>
                </label>
                <label className={`border-2 rounded-xl p-4 flex items-center cursor-pointer transition-all ${config['Throughput Capacity'] === '120 Samples / Hour' ? 'border-purple-600 bg-purple-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" name="throughput" className="w-5 h-5 text-purple-600 mr-3 focus:ring-purple-500"
                    checked={config['Throughput Capacity'] === '120 Samples / Hour'}
                    onChange={() => handleConfigChange('Throughput Capacity', '120 Samples / Hour')}
                  />
                  <span className="font-semibold text-gray-900">120 Samples / Hour</span>
                </label>
              </div>
            </div>

            {/* 2. Auto-Loader Size */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Auto-Loader Size</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`border-2 rounded-xl p-4 flex items-center cursor-pointer transition-all ${config['Auto-Loader Size'] === 'Standard 50-Tube' ? 'border-purple-600 bg-purple-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" name="autoloader" className="w-5 h-5 text-purple-600 mr-3 focus:ring-purple-500"
                    checked={config['Auto-Loader Size'] === 'Standard 50-Tube'}
                    onChange={() => handleConfigChange('Auto-Loader Size', 'Standard 50-Tube')}
                  />
                  <span className="font-semibold text-gray-900">Standard 50-Tube</span>
                </label>
                <label className={`border-2 rounded-xl p-4 flex items-center cursor-pointer transition-all ${config['Auto-Loader Size'] === 'Extended 100-Tube' ? 'border-purple-600 bg-purple-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" name="autoloader" className="w-5 h-5 text-purple-600 mr-3 focus:ring-purple-500"
                    checked={config['Auto-Loader Size'] === 'Extended 100-Tube'}
                    onChange={() => handleConfigChange('Auto-Loader Size', 'Extended 100-Tube')}
                  />
                  <span className="font-semibold text-gray-900">Extended 100-Tube</span>
                </label>
              </div>
            </div>

            {/* 3. LIS Integration */}
            <div className="mb-10 pb-10 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">LIS Integration</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`border-2 rounded-xl p-4 flex items-center cursor-pointer transition-all ${config['LIS Integration'] === 'Standard HL7' ? 'border-purple-600 bg-purple-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" name="lis" className="w-5 h-5 text-purple-600 mr-3 focus:ring-purple-500"
                    checked={config['LIS Integration'] === 'Standard HL7'}
                    onChange={() => handleConfigChange('LIS Integration', 'Standard HL7')}
                  />
                  <span className="font-semibold text-gray-900">Standard HL7</span>
                </label>
                <label className={`border-2 rounded-xl p-4 flex items-center cursor-pointer transition-all ${config['LIS Integration'] === 'Bi-Directional LIS/HIS' ? 'border-purple-600 bg-purple-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" name="lis" className="w-5 h-5 text-purple-600 mr-3 focus:ring-purple-500"
                    checked={config['LIS Integration'] === 'Bi-Directional LIS/HIS'}
                    onChange={() => handleConfigChange('LIS Integration', 'Bi-Directional LIS/HIS')}
                  />
                  <span className="font-semibold text-gray-900">Bi-Directional LIS/HIS</span>
                </label>
              </div>
            </div>

            {/* --- CONTACT INFO SECTION --- */}
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Your Contact Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} 
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-600 outline-none" 
                  placeholder="Dr. Jane Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <input required type="email" name="email" value={formData.email} onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-600 outline-none" 
                  placeholder="jane.doe@hospital.com"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-600 outline-none" 
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 mb-2">Additional Notes / Facility Name</label>
              <textarea name="message" value={formData.message} onChange={handleInputChange} rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-600 outline-none resize-none" 
                placeholder="Please include any specific installation requirements..."
              ></textarea>
            </div>

            <button type="submit" disabled={isSending} 
              className="w-full bg-slate-900 hover:bg-purple-700 text-white font-bold text-lg h-14 rounded-xl shadow-lg transition-colors flex items-center justify-center">
              {isSending ? <><Loader2 className="h-6 w-6 mr-3 animate-spin" /> Submitting Request...</> : 'Submit Quote Request'}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}