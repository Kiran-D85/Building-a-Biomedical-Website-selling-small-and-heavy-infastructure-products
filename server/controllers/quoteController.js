const Quote = require('../models/Quote');
const { buildPDF } = require('../utils/generateQuotePDF');
const { sendEmail } = require('../utils/sendEmail');
const path = require('path');

// --- 1. Create a new quote request (From the Storefront) ---
exports.createQuoteRequest = async (req, res) => {
  try {
    const newQuote = new Quote(req.body);
    await newQuote.save();
    res.status(201).json({ message: "Quote requested successfully!", quote: newQuote });
  } catch (error) {
    console.error("Error creating quote:", error);
    res.status(500).json({ error: 'Failed to save quote request' });
  }
};

// --- 2. Get all quotes (For the Admin Dashboard) ---
exports.getAllQuotes = async (req, res) => {
  try {
    // Sort by newest requests first
    const quotes = await Quote.find().sort({ createdAt: -1 }); 
    res.status(200).json(quotes);
  } catch (error) {
    console.error("Error fetching quotes:", error);
    res.status(500).json({ error: 'Failed to fetch quotes' });
  }
};

// --- 3. Process & Respond (Generates PDF, Updates Price, Sends Email) ---
exports.respondToQuote = async (req, res) => {
  try {
    const { quotedPrice, dueDate } = req.body;
    
    // 1. Find the quote AND update it with the new financial details BEFORE making the PDF
    const quote = await Quote.findByIdAndUpdate(
      req.params.id,
      {
        quotedPrice: quotedPrice || 145000, // Safe fallback price
        dueDate: dueDate || new Date(new Date().setDate(new Date().getDate() + 30)), // Defaults to 30 days from today
        status: 'Responded'
      },
      { new: true } // Return the freshly updated data
    );

    if (!quote) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    // 2. Safety check for the email
    if (!quote.clientEmail) {
      console.error("Missing Email for Quote:", quote._id);
      return res.status(400).json({ error: 'Cannot process: This quote is missing a client email address.' });
    }

    // 3. Generate the PDF
    const pdfPath = path.join(__dirname, `../tmp/Quote_${quote._id}.pdf`);
    await buildPDF(quote, pdfPath);

    // 4. Send the Email
    await sendEmail(quote, pdfPath);
    
    res.status(200).json({ message: 'Quote processed and emailed successfully!', quote });
  } catch (error) {
    console.error("Error processing quote:", error);
    res.status(500).json({ error: 'Failed to process quote' });
  }
};

// --- 4. Client Accepts Quote (From the Magic Link) ---
exports.acceptQuote = async (req, res) => {
  try {
    const { signature } = req.body;
    
    // Find the quote and update its status to 'Accepted'
    const updatedQuote = await Quote.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'Accepted',
        message: `Digitally signed by: ${signature}` 
      },
      { new: true }
    );

    if (!updatedQuote) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    res.status(200).json({ message: "Proposal officially accepted!", quote: updatedQuote });
  } catch (error) {
    console.error("Error accepting quote:", error);
    res.status(500).json({ error: 'Failed to process acceptance' });
  }
};