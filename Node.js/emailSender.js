const nodemailer = require('nodemailer');

async function sendEmail() {
  const senderEmail = process.env.GMAIL_USER || 'your-email@gmail.com';
  const appPassword = process.env.GMAIL_APP_PASSWORD || 'your-16-char-app-password';
  const recipientEmail = process.env.TO_EMAIL || 'recipient@example.com';

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: senderEmail,
      pass: appPassword,
    },
  });

  const mailOptions = {
    from: senderEmail,
    to: recipientEmail,
    subject: 'Node.js Nodemailer Test',
    text: 'Hello! This email was sent using Node.js and nodemailer.',
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

sendEmail();