const PDFDocument = require('pdfkit');
const fs = require('fs');

const buildPDF = (quote, filepath) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      const stream = fs.createWriteStream(filepath);

      doc.pipe(stream);

      // --- 1. HEADER SECTION ---
      doc.font('Helvetica-Bold')
         .fontSize(20)
         .fillColor('#6B21A8') 
         .text('VRS Biomedical Solutions', { align: 'center' });
         
      doc.font('Helvetica')
         .fontSize(10)
         .fillColor('#6B7280')
         .text('Official Quotation & Technical Proposal', { align: 'center' });
         
      doc.moveDown(2);

      // --- 2. METADATA SECTION ---
      doc.font('Helvetica-Bold').fontSize(12).fillColor('#000000').text('Quote Reference: ', { continued: true })
         .font('Helvetica').text(String(quote._id).slice(-8).toUpperCase());
      
      doc.font('Helvetica-Bold').text('Date Generated: ', { continued: true })
         .font('Helvetica').text(new Date().toLocaleDateString());
      
      doc.moveDown(1.5);

      // --- 3. CLIENT DETAILS SECTION ---
      doc.font('Helvetica-Bold').fontSize(14).text('Client Information', { underline: true });
      doc.moveDown(0.5);
      
      doc.fontSize(10);
      doc.font('Helvetica-Bold').text('Name: ', { continued: true }).font('Helvetica').text(quote.clientName || 'N/A');
      doc.font('Helvetica-Bold').text('Email: ', { continued: true }).font('Helvetica').text(quote.clientEmail || 'N/A');
      if (quote.clientPhone) {
        doc.font('Helvetica-Bold').text('Phone: ', { continued: true }).font('Helvetica').text(quote.clientPhone);
      }
      
      doc.moveDown(1.5);

      // --- 4. EQUIPMENT SPECIFICATIONS SECTION ---
      doc.font('Helvetica-Bold')
         .fontSize(14)
         .fillColor('#000000')
         .text('Equipment Specifications', { underline: true });
      doc.moveDown(0.5);

      doc.font('Helvetica-Bold')
         .fontSize(12)
         .fillColor('#4B5563') 
         .text('Product Model: ', { continued: true })
         .font('Helvetica')
         .fillColor('#000000')
         .text(quote.productName || 'Standard Medical Equipment');
      doc.moveDown(0.5);

      // THE FIX: Safe iteration over the configuration object
      const configObj = quote.configuration || {};
      const configKeys = Object.keys(configObj);

      if (configKeys.length > 0) {
        configKeys.forEach((key) => {
          doc.font('Helvetica-Bold')
             .fontSize(10)
             .text(`• ${key}: `, { continued: true, indent: 15 })
             .font('Helvetica')
             .text(String(configObj[key])); 
          doc.moveDown(0.3);
        });
      } else {
        doc.font('Helvetica')
           .fontSize(10)
           .text('Standard base configuration.', { indent: 15 });
      }

      // --- 5. FINANCIAL SUMMARY SECTION ---
      doc.moveDown(3);

      doc.font('Helvetica-Bold')
         .fillColor('#000000') 
         .fontSize(16)
         .text(`Total Investment: $${Number(quote.quotedPrice).toLocaleString()}`, { align: 'right' });

      doc.font('Helvetica')
         .fontSize(10)
         .fillColor('#4B5563') 
         .text(`Proposal Valid Until: ${new Date(quote.dueDate).toLocaleDateString()}`, { align: 'right' });

      // --- 6. FOOTER ---
      doc.moveDown(4);
      doc.font('Helvetica-Oblique')
         .fontSize(10)
         .fillColor('#9CA3AF')
         .text('Thank you for choosing VRS Biomedical Solutions for your medical infrastructure needs.', { align: 'center' });

      doc.end();

      stream.on('finish', () => resolve(filepath));
      stream.on('error', (err) => reject(err));

    } catch (error) {
      reject(error);
    }
  });
};

module.exports = { buildPDF };