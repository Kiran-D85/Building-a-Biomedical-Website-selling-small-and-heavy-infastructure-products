require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const quoteController = require('./controllers/quoteController');
const checkoutController = require('./controllers/checkoutController');
const productController = require('./controllers/productController');
const app = express();

// 1. Middleware (Allows your React frontend to talk to this backend)
app.use(cors());
app.use(express.json());

// 2. Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// 3. API Routes
app.post('/api/quotes', quoteController.createQuoteRequest);
app.get('/api/quotes', quoteController.getAllQuotes);
app.post('/api/quotes/:id/respond', quoteController.respondToQuote);
app.put('/api/quotes/:id/accept', quoteController.acceptQuote); 
app.post('/api/checkout', checkoutController.processCheckout);
app.get('/api/seed', productController.seedDatabase);
// 4. Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});