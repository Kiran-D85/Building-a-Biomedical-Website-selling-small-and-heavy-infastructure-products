import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Loader2 } from 'lucide-react';

export default function ProposalAcceptancePage() {
  const { id } = useParams();
  
  // State for the specific quote data and UI status
  const [quote, setQuote] = useState<any>(null);
  const [signature, setSignature] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const [error, setError] = useState('');

  // Fetch the quote details so the client can review them
  useEffect(() => {
    fetch('http://localhost:5000/api/quotes')
      .then(res => res.json())
      .then(data => {
        const foundQuote = data.find((q: any) => q._id === id);
        if (foundQuote) setQuote(foundQuote);
      })
      .catch(err => console.error("Error fetching quote:", err));
  }, [id]);

  const handleAccept = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signature.trim()) return;
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch(`http://localhost:5000/api/quotes/${id}/accept`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ signature })
      });

      if (response.ok) {
        setIsAccepted(true);
      } else {
        setError('Failed to process acceptance. Please contact support.');
      }
    } catch (err) {
      setError('Connection error. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!quote) return <div className="min-h-screen flex items-center justify-center">Loading proposal details...</div>;

  // If already accepted or just accepted
  if (isAccepted || quote.status === 'Accepted') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center border border-gray-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Proposal Accepted!</h2>
          <p className="text-gray-600">
            Thank you, {quote.clientName}. This agreement has been securely logged. Our fulfillment team will contact you shortly regarding shipping and installation.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Official Proposal Review</h1>
          <p className="text-slate-400">Reference: {quote._id.slice(-8).toUpperCase()}</p>
        </div>

        {/* Content Review */}
        <div className="p-8">
          <div className="bg-purple-50 rounded-2xl p-6 border border-purple-100 mb-8 flex justify-between items-center">
            <div>
              <h3 className="text-purple-900 font-bold mb-1">{quote.productName}</h3>
              <p className="text-purple-700 text-sm">Prepared for {quote.clientName}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-purple-600 font-bold uppercase tracking-wider mb-1">Total Investment</p>
              <p className="text-3xl font-black text-gray-900">${quote.quotedPrice?.toLocaleString()}</p>
            </div>
          </div>

          <form onSubmit={handleAccept} className="border-t border-gray-100 pt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <ShieldCheck className="w-6 h-6 mr-2 text-green-600" />
              Digital Authorization
            </h3>
            <p className="text-gray-600 mb-6">
              By typing your full name below, you officially accept the terms, pricing, and configurations outlined in the attached PDF proposal.
            </p>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-2">Type your full name to sign</label>
              <input 
                required 
                type="text" 
                value={signature} 
                onChange={(e) => setSignature(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 outline-none font-medium" 
                placeholder="e.g., Dr. Jane Doe"
              />
            </div>

            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

            <button type="submit" disabled={isSubmitting || !signature.trim()} 
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-bold text-lg h-14 rounded-xl shadow-lg transition-colors flex items-center justify-center">
              {isSubmitting ? <><Loader2 className="h-6 w-6 mr-3 animate-spin" /> Processing...</> : 'Authorize & Accept Proposal'}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}