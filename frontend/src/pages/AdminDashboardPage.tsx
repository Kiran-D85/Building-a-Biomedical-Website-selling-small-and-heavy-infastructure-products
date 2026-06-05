import React, { useEffect, useState } from 'react';
import { FileText, CheckCircle2, Clock, Mail, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QuoteRequest {
  _id: string;
  productName: string;
  clientName: string;
  clientEmail: string;
  status: 'Pending' | 'Responded' | 'Accepted';
  createdAt: string;
  configuration: Record<string, string>;
}

export default function AdminDashboardPage() {
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);
  const [price, setPrice] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Fetch real data from your Express backend
  useEffect(() => {
    fetch('http://localhost:5000/api/quotes')
      .then(res => res.json())
      .then(data => {
        setQuotes(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch quotes", err);
        setLoading(false);
      });
  }, []);

  // Handle the Form Submission to generate the PDF
  const handleSendQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQuote) return;
    setIsSending(true);

    try {
      const response = await fetch(`http://localhost:5000/api/quotes/${selectedQuote._id}/respond`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          quotedPrice: Number(price), 
          dueDate: dueDate 
        })
      });

      if (response.ok) {
        // Update the UI to show it was sent
        setQuotes(quotes.map(q => q._id === selectedQuote._id ? { ...q, status: 'Responded' } : q));
        setSelectedQuote(null); // Close modal
        alert("PDF generated and emailed successfully!");
      } else {
        alert("Failed to generate PDF. Check backend console.");
      }
    } catch (error) {
      console.error("Error sending quote:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="p-10">
      
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Quote Management</h1>
          <p className="text-gray-600">Review client configurations, set pricing, and issue official PDF proposals.</p>
        </div>
        <div className="bg-purple-100 text-purple-800 px-5 py-3 rounded-xl font-bold shadow-sm">
          Pending Approvals: {quotes.filter(q => q.status === 'Pending').length}
        </div>
      </div>

      {/* The Data Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500">Loading database records...</div>
        ) : quotes.length === 0 ? (
          <div className="p-12 text-center text-gray-500">No quotes received yet.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm uppercase tracking-wider text-gray-500">
                <th className="p-5 font-bold">Date</th>
                <th className="p-5 font-bold">Client Details</th>
                <th className="p-5 font-bold">Requested Configuration</th>
                <th className="p-5 font-bold">Status</th>
                <th className="p-5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {quotes.map((quote) => (
                <tr key={quote._id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-5 text-sm text-gray-600">{new Date(quote.createdAt).toLocaleDateString()}</td>
                  <td className="p-5">
                    <p className="font-bold text-gray-900">{quote.clientName}</p>
                    <p className="text-sm text-gray-500 flex items-center mt-1"><Mail className="h-3 w-3 mr-1" /> {quote.clientEmail}</p>
                  </td>
                  <td className="p-5">
                    <p className="font-bold text-purple-700">{quote.productName}</p>
                    <div className="text-xs text-gray-500 mt-2 space-y-1">
                      {quote.configuration && Object.entries(quote.configuration).map(([key, val]) => (
                        <div key={key} className="bg-gray-100 px-2 py-1 rounded inline-block mr-2 mb-1">
                          <span className="font-semibold">{key}:</span> {val}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="p-5">
                    {quote.status === 'Pending' ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-800">
                        <Clock className="h-3 w-3 mr-1.5" /> Pending
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800">
                        <CheckCircle2 className="h-3 w-3 mr-1.5" /> Responded
                      </span>
                    )}
                  </td>
                  <td className="p-5 text-right">
                    {quote.status === 'Pending' ? (
                      <Button onClick={() => setSelectedQuote(quote)} className="bg-gray-900 hover:bg-purple-700 text-white shadow-md transition-colors">
                        Process Quote
                      </Button>
                    ) : (
                      <Button variant="outline" className="text-gray-400 border-gray-200" disabled>Completed</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* The Processing Modal */}
      {selectedQuote && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="bg-gray-900 p-6 flex justify-between items-center text-white">
              <div>
                <h3 className="font-bold text-lg">Process Quotation</h3>
                <p className="text-gray-400 text-sm">For: {selectedQuote.clientName}</p>
              </div>
              <button onClick={() => setSelectedQuote(null)} className="text-gray-400 hover:text-white"><X className="h-6 w-6" /></button>
            </div>
            
            <form onSubmit={handleSendQuote} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Final Quoted Price (USD)</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-gray-500 font-bold">$</span>
                  <input 
                    type="number" required value={price} onChange={(e) => setPrice(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-600 outline-none" 
                    placeholder="e.g. 245000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Proposal Valid Until</label>
                <input 
                  type="date" required value={dueDate} onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-600 outline-none" 
                />
              </div>

              <div className="bg-purple-50 p-4 rounded-xl text-sm text-purple-800 border border-purple-100">
                Submitting this form will automatically generate an official PDF and email it directly to <strong>{selectedQuote.clientEmail}</strong>.
              </div>

              <Button type="submit" disabled={isSending} className="w-full bg-purple-600 hover:bg-purple-700 text-white h-12 text-lg">
                {isSending ? 'Generating PDF...' : <><FileText className="h-5 w-5 mr-2" /> Generate & Send PDF</>}
              </Button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}