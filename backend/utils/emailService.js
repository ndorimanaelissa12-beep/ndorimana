import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const {
  EMAIL_HOST,
  EMAIL_PORT,
  EMAIL_USER,
  EMAIL_PASS,
  EMAIL_FROM,
} = process.env;

const hasEmailConfig = EMAIL_HOST && EMAIL_USER && EMAIL_PASS;

let transporter = null;

if (hasEmailConfig) {
  transporter = nodemailer.createTransport({
    host: EMAIL_HOST,
    port: Number(EMAIL_PORT) || 587,
    secure: Number(EMAIL_PORT) === 465, // true for 465, false for other ports
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });

  transporter.verify((error, success) => {
    if (error) {
      console.error('Email transporter verification failed:', error.message);
    } else {
      console.log('Email server is ready to send messages');
    }
  });
} else {
  console.warn(
    '\n⚠️  EMAIL CONFIGURATION MISSING\n' +
    '   Email notifications are disabled.\n' +
    '   Add these variables to your backend/.env file to enable emails:\n\n' +
    '   EMAIL_HOST=smtp.gmail.com\n' +
    '   EMAIL_PORT=587\n' +
    '   EMAIL_USER=your-email@gmail.com\n' +
    '   EMAIL_PASS=your-app-password\n' +
    '   EMAIL_FROM="Garage Pro <your-email@gmail.com>"\n'
  );
}

/**
 * Send a registration/welcome email to a newly registered user
 * @param {Object} user - The user object (name, email, role)
 */
export const sendRegistrationEmail = async (user) => {
  if (!transporter) {
    console.log('Skipping registration email — no email config');
    return;
  }

  try {
    const { name, email, role } = user;

    const subject = 'Welcome to Garage Pro — Registration Successful';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #7c3aed;">Welcome to Garage Pro, ${name}!</h2>
        <p>Your account has been successfully created.</p>
        
        <div style="background: #f9fafb; padding: 15px; border-radius: 6px; margin: 15px 0;">
          <p style="margin: 5px 0;"><strong>Name:</strong> ${name}</p>
          <p style="margin: 5px 0;"><strong>Email:</strong> ${email}</p>
          <p style="margin: 5px 0;"><strong>Role:</strong> ${role.charAt(0).toUpperCase() + role.slice(1)}</p>
        </div>

        <p>You can now log in to your dashboard and start using our services.</p>
        <p style="margin-top: 20px; color: #6b7280; font-size: 12px;">
          If you did not create this account, please contact our support team immediately.
        </p>
      </div>
    `;

    const text = `Welcome to Garage Pro, ${name}!\n\nYour account has been successfully created.\n\nName: ${name}\nEmail: ${email}\nRole: ${role}\n\nYou can now log in to your dashboard and start using our services.`;

    const info = await transporter.sendMail({
      from: EMAIL_FROM || '"Garage Pro" <no-reply@garagepro.com>',
      to: email,
      subject,
      text,
      html,
    });

    console.log('Registration email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Failed to send registration email:', error.message);
    // Don't throw — we don't want to break registration if email fails
  }
};

/**
 * Send a payment confirmation email to the customer
 * @param {Object} payment - The payment object (amount, method, status, paidAt)
 * @param {Object} customer - The customer object (name, email)
 * @param {Object} serviceOrder - Optional service order details
 */
export const sendPaymentConfirmationEmail = async (payment, customer, serviceOrder = null) => {
  if (!transporter) {
    console.log('Skipping payment confirmation email — no email config');
    return;
  }

  try {
    const { name, email } = customer;
    const { amount, method, status, paidAt } = payment;

    const formattedDate = paidAt
      ? new Date(paidAt).toLocaleString()
      : new Date().toLocaleString();

    const subject = 'Payment Confirmation — Garage Pro';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #7c3aed;">Payment Confirmation</h2>
        <p>Hi ${name},</p>
        <p>Thank you for your payment. Here are your payment details:</p>
        
        <div style="background: #f9fafb; padding: 15px; border-radius: 6px; margin: 15px 0;">
          <p style="margin: 5px 0;"><strong>Amount Paid:</strong> $${Number(amount).toFixed(2)}</p>
          <p style="margin: 5px 0;"><strong>Payment Method:</strong> ${method.charAt(0).toUpperCase() + method.slice(1)}</p>
          <p style="margin: 5px 0;"><strong>Status:</strong> ${status.charAt(0).toUpperCase() + status.slice(1)}</p>
          <p style="margin: 5px 0;"><strong>Date:</strong> ${formattedDate}</p>
          ${serviceOrder ? `<p style="margin: 5px 0;"><strong>Service Order:</strong> #${serviceOrder._id}</p>` : ''}
        </div>

        <p>If you have any questions about this payment, please contact our support team.</p>
        <p style="margin-top: 20px; color: #6b7280; font-size: 12px;">
          This is an automated message. Please do not reply directly to this email.
        </p>
      </div>
    `;

    const text = `Payment Confirmation\n\nHi ${name},\n\nThank you for your payment.\n\nAmount Paid: $${Number(amount).toFixed(2)}\nPayment Method: ${method}\nStatus: ${status}\nDate: ${formattedDate}\n\nIf you have any questions, please contact our support team.`;

    const info = await transporter.sendMail({
      from: EMAIL_FROM || '"Garage Pro" <no-reply@garagepro.com>',
      to: email,
      subject,
      text,
      html,
    });

    console.log('Payment confirmation email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Failed to send payment confirmation email:', error.message);
    // Don't throw — we don't want to break payment creation if email fails
  }
};

