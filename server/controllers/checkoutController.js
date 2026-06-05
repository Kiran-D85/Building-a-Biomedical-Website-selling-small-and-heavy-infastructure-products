const Order = require('../models/Order');
const Product = require('../models/Product');
const Razorpay = require('razorpay'); 

exports.processCheckout = async (req, res) => {
  try {
    const { customerDetails, cartItems, couponCode, paymentMode } = req.body;

    console.log("🚨 CHECKOUT ATTEMPT 🚨");
    console.log("Received cartItems:", cartItems);

    // 1. SECURITY: Calculate the subtotal directly from the Database
    let subtotal = 0;
    const verifiedItems = [];

    for (const item of cartItems) {
      const product = await Product.findById(item.productId);
      
      if (!product) {
        return res.status(404).json({ error: `Product missing or unavailable.` });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      verifiedItems.push({
        productId: product._id,
        name: product.name,
        quantity: item.quantity,
        priceAtPurchase: product.price 
      });
    }

    // 2. APPLY DISCOUNTS
    let discountAmount = 0;
    if (couponCode === 'WELCOME10') {
        discountAmount = subtotal * 0.10;
    }

    const finalTotal = subtotal - discountAmount;

    // 3. GENERATE RAZORPAY ORDER
    const razorpay = new Razorpay({ 
      key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_mock_key', 
      key_secret: process.env.RAZORPAY_SECRET || 'mock_secret' 
    });

    const paymentOptions = {
        amount: Math.round(finalTotal * 100), // Paise
        currency: "INR",
        receipt: `rcpt_${Date.now()}`
    };

    const razorpayOrder = await razorpay.orders.create(paymentOptions);

    // 4. SAVE PENDING ORDER TO DATABASE
    const newOrder = new Order({
        customerName: customerDetails.name,
        phone: customerDetails.phone,
        email: customerDetails.email,
        shippingAddress: customerDetails.address,
        items: verifiedItems,
        subtotal: subtotal,
        appliedCoupon: discountAmount > 0 ? couponCode : null,
        discountAmount: discountAmount,
        finalTotal: finalTotal,
        paymentMode: paymentMode,
        paymentStatus: 'Pending',
        transactionId: razorpayOrder.id 
    });

    await newOrder.save();

    

    // 5. RESPOND TO FRONTEND
    res.status(200).json({
        message: 'Checkout initialized securely.',
        orderId: newOrder._id,
        verifiedTotal: finalTotal,
        razorpayOrderId: razorpayOrder.id 
    });

  } catch (error) {
    console.error("Checkout Error:", error);
    res.status(500).json({ error: 'Failed to process checkout securely.' });
  }
};