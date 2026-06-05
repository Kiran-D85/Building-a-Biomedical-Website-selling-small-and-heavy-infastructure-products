const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  priceAtPurchase: { type: Number, required: true } // Crucial for tax/accounting integrity
});

const orderSchema = new mongoose.Schema({
  // 1. Customer Details
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  
  // 2. Shipping Address
  shippingAddress: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true }
  },

  // 3. Order Payload
  items: [orderItemSchema],
  
  // 4. Financials & Discounts
  subtotal: { type: Number, required: true },
  appliedCoupon: { type: String, default: null },
  discountAmount: { type: Number, default: 0 },
  finalTotal: { type: Number, required: true },

  // 5. Payment State
  paymentMode: { type: String, enum: ['UPI', 'Credit Card', 'Debit Card', 'Net Banking'], required: true },
  paymentStatus: { type: String, enum: ['Pending', 'Completed', 'Failed'], default: 'Pending' },
  transactionId: { type: String }, // Provided by Razorpay post-payment
  
  // 6. Fulfillment State
  orderStatus: { type: String, enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled'], default: 'Processing' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);