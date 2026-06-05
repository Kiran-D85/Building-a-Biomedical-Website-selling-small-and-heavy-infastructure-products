require('dotenv').config();
const nodemailer = require('nodemailer');

console.log("Attempting to log in as:", process.env.EMAIL_USER);

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// This verifies the connection without actually sending an email
transporter.verify(function(error, success) {
  if (error) {
    console.log("\n❌ Google Rejected the Login:");
    console.log(error.message);
  } else {
    console.log("\n✅ Google Accepted the Login! Nodemailer is authorized.");
  }
});