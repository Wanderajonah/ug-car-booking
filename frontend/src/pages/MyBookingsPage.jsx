import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { formatPrice } from '../utils/format';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/bookings/my').then(res => setBookings(res.data.bookings || [])).catch(() => setBookings([])).finally(() => setLoading(false));
  }, []);

  const cancelBooking = async (id) => {
    if (!confirm('Cancel this booking?')) return;
    try {
      await api.put(`/bookings/${id}/cancel`);
      setBookings(b => b.map(x => x._id === id ? { ...x, status: 'cancelled' } : x));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel');
    }
  };

  const statusColor = (s) => {
    if (s === 'confirmed' || s === 'in-progress') return 'bg-green-100 text-green-800';
    if (s === 'completed') return 'bg-blue-100 text-blue-800';
    if (s === 'cancelled') return 'bg-red-100 text-red-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div></div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">My bookings</h1>
      <p className="text-gray-600 mb-8">View and manage your reservations</p>

      {bookings.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-600 mb-4">You have no bookings yet.</p>
          <Link to="/cars" className="btn-primary">Browse cars</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map(b => (
            <div key={b._id} className="card p-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div>
                  <p className="font-bold text-lg">{b.car?.make} {b.car?.model}</p>
                  <p className="text-sm text-gray-600">{b.bookingReference}</p>
                  <p className="mt-2">{new Date(b.pickupDate).toLocaleDateString()} — {new Date(b.returnDate).toLocaleDateString()}</p>
                  <p className="text-sm">{b.pickupLocation} → {b.dropoffLocation}</p>
                  <p className="font-bold text-primary-600 mt-2">{formatPrice(b.totalPrice)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${statusColor(b.status)}`}>{b.status}</span>
                  {['pending', 'confirmed'].includes(b.status) && (
                    <button onClick={() => cancelBooking(b._id)} className="text-red-600 hover:underline text-sm">Cancel</button>
                  )}
                  <Link to={`/booking-confirmation/${b._id}`} className="btn-secondary py-2 text-sm">View</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
