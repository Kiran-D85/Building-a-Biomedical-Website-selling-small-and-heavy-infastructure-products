import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface CartItem {
  _id: string;
  name: string;
  quantity: number;
  price?: number;
}

export default function CheckoutComponent({ cartItems }: { cartItems: CartItem[] }) {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [customerDetails, setCustomerDetails] = useState({
    name: '', email: '', phone: '',
    address: { street: '', city: '', state: '', postalCode: '' }
  });
  
  const [selectedPaymentMode, setSelectedPaymentMode] = useState('UPI');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (['street', 'city', 'state', 'postalCode'].includes(name)) {
      setCustomerDetails(prev => ({ ...prev, address: { ...prev.address, [name]: value } }));
    } else {
      setCustomerDetails(prev => ({ ...prev, [name]: value }));
    }
  };

  const executeCheckout = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setIsProcessing(true);
    setError(null);

    try {
      const payload = {
        customerDetails,
        cartItems: cartItems.map((item) => ({ productId: item._id, quantity: item.quantity })),
        paymentMode: selectedPaymentMode
      };

      const response = await fetch('http://localhost:5000/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Server rejected checkout');

      initializeRazorpay(data.verifiedTotal, data.razorpayOrderId);

    } catch (err: any) {
      setError(err.message);
      setIsProcessing(false);
    }
  };

  const initializeRazorpay = (amount: number, razorpayOrderId: string) => {
    const options = {
      key: "rzp_test_T0Lp1pnrxjVfkT", 
      amount: amount * 100, 
      currency: "INR",
      name: "VRS Biomedical Solutions",
      description: "Secure Checkout",
      order_id: razorpayOrderId, 
      handler: function (response: any) {
        // Updated: Redirect logic implemented here
        alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
        setIsProcessing(false);
        navigate(`/payment-success?payment_id=${response.razorpay_payment_id}`);
      },
      prefill: {
        name: customerDetails.name,
        email: customerDetails.email,
        contact: customerDetails.phone
      },
      theme: { color: "#0F172A" } 
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.on('payment.failed', function (response: any) {
      setError(`Payment Failed: ${response.error.description}`);
      setIsProcessing(false);
    });
    rzp.open();
  };

  return (
    <div className="p-8 max-w-md mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 border-b pb-4">Shipping & Payment</h2>
      {error && <div className="p-3 bg-red-50 text-red-700 rounded-lg border border-red-200 text-sm">{error}</div>}

      <form onSubmit={executeCheckout} className="space-y-4">
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">Contact Details</h3>
          <input required type="text" name="name" placeholder="Full Name" onChange={handleInputChange} className="w-full p-3 border rounded-xl" />
          <input required type="email" name="email" placeholder="Email Address" onChange={handleInputChange} className="w-full p-3 border rounded-xl" />
          <input required type="tel" name="phone" placeholder="Phone Number" onChange={handleInputChange} className="w-full p-3 border rounded-xl" />
        </div>
        <div className="space-y-3 pt-4">
          <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">Delivery Address</h3>
          <input required type="text" name="street" placeholder="Street Address" onChange={handleInputChange} className="w-full p-3 border rounded-xl" />
          <div className="grid grid-cols-2 gap-3">
            <input required type="text" name="city" placeholder="City" onChange={handleInputChange} className="w-full p-3 border rounded-xl" />
            <input required type="text" name="state" placeholder="State" onChange={handleInputChange} className="w-full p-3 border rounded-xl" />
          </div>
          <input required type="text" name="postalCode" placeholder="PIN Code" onChange={handleInputChange} className="w-full p-3 border rounded-xl" />
        </div>
        <button type="submit" disabled={isProcessing || cartItems.length === 0} className="w-full mt-6 py-4 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl disabled:bg-gray-300 transition-colors">
          {isProcessing ? 'Connecting to Gateway...' : 'Pay Securely'}
        </button>
      </form>
    </div>
  );
}
