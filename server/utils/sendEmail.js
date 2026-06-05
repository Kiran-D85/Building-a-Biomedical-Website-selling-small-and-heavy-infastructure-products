const nodemailer = require('nodemailer');

const sendEmail = async (quote, pdfPath) => {
  // Use Mailtrap or Gmail credentials here
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  // The secure Magic Link pointing to your React frontend
  const magicLink = `http://localhost:5173/proposal/${quote._id}`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: quote.clientEmail,
    subject: `Quotation & Technical Proposal: ${quote.productName}`,
    html: `
      <div style="font-family: Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #6B21A8;">VRS Biomedical Solutions</h2>
        <p>Dear ${quote.clientName},</p>
        <p>Thank you for requesting a quotation for the <strong>${quote.productName}</strong>. Your customized technical proposal and pricing details are attached to this email as a PDF.</p>
        <p>When you are ready to proceed, please click the button below to review your configuration and securely accept the proposal.</p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${magicLink}" style="background-color: #0F172A; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
            Review & Accept Proposal
          </a>
        </div>
        
        <p style="color: #6B7280; font-size: 12px; border-top: 1px solid #e5e7eb; padding-top: 15px;">
          If you have any questions or need to adjust your configuration, please reply directly to this email.
        </p>
      </div>
    `,
    attachments: [
      {
        filename: `${(quote.clientName || 'VRS_Client').replace(/\s+/g, '_')}_Quote.pdf`,
        path: pdfPath
      }
    ]
  }; 

  await transporter.sendMail(mailOptions);
};

module.exports = { sendEmail };