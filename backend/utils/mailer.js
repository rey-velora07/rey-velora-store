const nodemailer = require('nodemailer');

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER || process.env.ADMIN_EMAIL,
      pass: process.env.SMTP_PASS || process.env.ADMIN_PASSWORD
    }
  });
}

async function sendMail({ to, subject, html, text }) {
  const transporter = createTransporter();
  return transporter.sendMail({
    from: `"My Store" <${process.env.SMTP_USER || process.env.ADMIN_EMAIL}>`,
    to, subject, html, text
  });
}

module.exports = { sendMail };
