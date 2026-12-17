const nodemailer = require('nodemailer');

const createTransporter = () => {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_APP_PASSWORD;

  if (!user || !pass || pass === 'your_gmail_app_password_here' || pass.includes('placeholder')) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user,
      pass
    }
  });
};

const sendContactNotification = async ({ name, email, subject, message }) => {
  const transporter = createTransporter();
  const recipient = process.env.CONTACT_TO_EMAIL || 'davghatpooja@gmail.com';

  if (!transporter) {
    console.log(`📨 [Email Service Mock] In production, email would be sent to ${recipient}:`);
    console.log(`   From: ${name} <${email}>`);
    console.log(`   Subject: ${subject}`);
    console.log(`   Message: ${message}`);
    return { mock: true, sent: false };
  }

  try {
    // 1. Notification to Puja
    const adminMailOptions = {
      from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
      to: recipient,
      replyTo: email,
      subject: `💼 New Portfolio Message: ${subject} from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #4f46e5; margin-top: 0;">New Contact Form Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Subject:</strong> ${subject}</p>
          <div style="margin-top: 20px; padding: 15px; background-color: #f8fafc; border-left: 4px solid #4f46e5; border-radius: 4px;">
            <p style="white-space: pre-wrap; margin: 0;">${message}</p>
          </div>
          <p style="color: #94a3b8; font-size: 12px; margin-top: 30px;">Received via Puja Davghat Portfolio REST API</p>
        </div>
      `
    };

    await transporter.sendMail(adminMailOptions);

    // 2. Optional Auto-Reply to visitor
    if (process.env.SEND_AUTO_REPLY === 'true') {
      const autoReplyOptions = {
        from: `"Puja Davghat" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `Thank you for reaching out, ${name}!`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
            <h2 style="color: #4f46e5;">Hi ${name},</h2>
            <p>Thank you for getting in touch through my portfolio. I've received your message regarding "<strong>${subject}</strong>" and will review it promptly.</p>
            <p>If you'd like to check out more of my work in the meantime, feel free to visit my <a href="https://github.com/Puja-davghat" style="color: #4f46e5;">GitHub</a>.</p>
            <br />
            <p>Best regards,<br /><strong>Puja Davghat</strong><br />Full-Stack Developer</p>
          </div>
        `
      };
      await transporter.sendMail(autoReplyOptions);
    }

    return { mock: false, sent: true };
  } catch (error) {
    console.error('❌ Email sending failed:', error.message);
    return { mock: false, sent: false, error: error.message };
  }
};

module.exports = { sendContactNotification };
