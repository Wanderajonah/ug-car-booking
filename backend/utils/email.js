const nodemailer = require('nodemailer');

const createTransporter = () => {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
      port: process.env.EMAIL_PORT || 587,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }
  return null;
};

const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-UG', {
    style: 'currency',
    currency: 'UGX',
    minimumFractionDigits: 0
  }).format(amount);
};

exports.sendBookingConfirmation = async (booking) => {
  const transporter = createTransporter();
  if (!transporter) return;

  const user = booking.user;
  const car = booking.car;
  const email = typeof user === 'object' ? user.email : (await require('../models/User').findById(user))?.email;
  if (!email) return;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1a365d;">Uganda Car Rental - Booking Confirmation</h2>
      <p>Dear ${user.firstName || 'Customer'},</p>
      <p>Thank you for your booking. Here are your details:</p>
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Booking Reference</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${booking.bookingReference}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Vehicle</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${car.make} ${car.model}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Pickup</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${booking.pickupLocation} - ${new Date(booking.pickupDate).toLocaleDateString()} at ${booking.pickupTime}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Return</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${booking.dropoffLocation} - ${new Date(booking.returnDate).toLocaleDateString()} at ${booking.returnTime}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Total</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${formatPrice(booking.totalPrice)}</td></tr>
      </table>
      <p>For payment, please use ${booking.paymentMethod === 'mtn-mobile-money' ? 'MTN Mobile Money' : booking.paymentMethod === 'airtel-money' ? 'Airtel Money' : 'your bank card'}.</p>
      <p>Contact us at +256 700 123 456 or info@ugandacarrental.com for any queries.</p>
      <p>Safe travels!</p>
      <p><strong>Uganda Car Rental</strong></p>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || 'Uganda Car Rental <noreply@ugandacarrental.com>',
    to: email,
    subject: `Booking Confirmation - ${booking.bookingReference}`,
    html
  });
};
