const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  clientName: { type: String, required: true },
  clientEmail: { type: String, required: true },
  clientPhone: { type: String },
  message: { type: String },
  
  // THE FIX: Allow ANY object of radio button choices to be saved safely
  configuration: { 
    type: Object, 
    default: {} 
  },
  
  quotedPrice: { type: Number },
  dueDate: { type: Date },
  status: { type: String, enum: ['Pending', 'Responded', 'Accepted'], default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Quote', quoteSchema);