import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { formatPrice } from '../utils/format';

export default function BookingConfirmation() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/bookings/${id}`).then(res => setBooking(res.data.booking)).catch(() => setBooking(null)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div></div>;
  if (!booking) return <div className="max-w-2xl mx-auto px-4 py-16 text-center"><p className="text-xl">Booking not found.</p><Link to="/" className="text-primary-600 hover:underline">Go home</Link></div>;

  const car = booking.car;
  const user = booking.user;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Booking confirmed!</h1>
        <p className="text-gray-600 mt-2">Reference: <strong>{booking.bookingReference}</strong></p>
      </div>

      <div className="card p-6 space-y-6">
        <div>
          <h2 className="font-bold text-gray-900 mb-2">Vehicle</h2>
          <p className="text-lg">{car?.make} {car?.model}</p>
        </div>
        <div>
          <h2 className="font-bold text-gray-900 mb-2">Pickup</h2>
          <p>{booking.pickupLocation} — {new Date(booking.pickupDate).toLocaleDateString()} at {booking.pickupTime}</p>
        </div>
        <div>
          <h2 className="font-bold text-gray-900 mb-2">Return</h2>
          <p>{booking.dropoffLocation} — {new Date(booking.returnDate).toLocaleDateString()} at {booking.returnTime}</p>
        </div>
        <div>
          <h2 className="font-bold text-gray-900 mb-2">Total</h2>
          <p className="text-xl text-primary-600">{formatPrice(booking.totalPrice)}</p>
        </div>
        <p className="text-sm text-gray-500">A confirmation email has been sent to {user?.email}. For payment, please use {booking.paymentMethod === 'mtn-mobile-money' ? 'MTN Mobile Money' : booking.paymentMethod === 'airtel-money' ? 'Airtel Money' : 'your selected method'}.</p>
      </div>

      <div className="mt-8 text-center">
        <Link to="/my-bookings" className="btn-primary">View my bookings</Link>
        <Link to="/cars" className="btn-secondary ml-4">Book another car</Link>
      </div>
    </div>
  );
}
