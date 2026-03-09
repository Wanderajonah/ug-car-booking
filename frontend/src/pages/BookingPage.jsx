import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatPrice, LOCATIONS, TIME_SLOTS, PAYMENT_METHODS } from '../utils/format';

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    pickupLocation: 'Kampala',
    dropoffLocation: 'Kampala',
    pickupDate: '',
    pickupTime: '09:00',
    returnDate: '',
    returnTime: '09:00',
    paymentMethod: 'mtn-mobile-money',
    specialRequests: '',
  });
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalDays, setTotalDays] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/cars/${id}`).then(res => setCar(res.data.car)).catch(() => setCar(null)).finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!car || !form.pickupDate || !form.returnDate) return;
    api.get(`/bookings/calculate?carId=${car._id}&pickupDate=${form.pickupDate}&returnDate=${form.returnDate}`)
      .then(res => {
        setTotalPrice(res.data.totalPrice);
        setTotalDays(res.data.totalDays);
      })
      .catch(() => {});
  }, [car, form.pickupDate, form.returnDate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/bookings', {
        carId: car._id,
        ...form,
      });
      navigate(`/booking-confirmation/${res.data.booking._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !car) return <div className="min-h-[60vh] flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div></div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Book {car.make} {car.model}</h1>
      <p className="text-gray-600 mb-8">Complete your reservation</p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-6">Pickup & Return</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pickup location</label>
              <select value={form.pickupLocation} onChange={e => setForm(f => ({ ...f, pickupLocation: e.target.value }))} className="input-field" required>
                {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Dropoff location</label>
              <select value={form.dropoffLocation} onChange={e => setForm(f => ({ ...f, dropoffLocation: e.target.value }))} className="input-field" required>
                {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pickup date</label>
              <input type="date" value={form.pickupDate} onChange={e => setForm(f => ({ ...f, pickupDate: e.target.value }))} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pickup time</label>
              <select value={form.pickupTime} onChange={e => setForm(f => ({ ...f, pickupTime: e.target.value }))} className="input-field">
                {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Return date</label>
              <input type="date" value={form.returnDate} onChange={e => setForm(f => ({ ...f, returnDate: e.target.value }))} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Return time</label>
              <select value={form.returnTime} onChange={e => setForm(f => ({ ...f, returnTime: e.target.value }))} className="input-field">
                {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold mb-6">Payment</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Payment method</label>
            <div className="space-y-2">
              {PAYMENT_METHODS.map(pm => (
                <label key={pm.value} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="payment" value={pm.value} checked={form.paymentMethod === pm.value} onChange={e => setForm(f => ({ ...f, paymentMethod: e.target.value }))} />
                  <span>{pm.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Special requests (optional)</label>
            <textarea value={form.specialRequests} onChange={e => setForm(f => ({ ...f, specialRequests: e.target.value }))} className="input-field" rows={3} placeholder="Any special requirements?" />
          </div>
        </div>

        <div className="card p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <p className="text-gray-600">{totalDays} day(s) × {formatPrice(car.pricePerDay)}</p>
            <p className="text-2xl font-bold text-primary-600 mt-1">{formatPrice(totalPrice)}</p>
          </div>
          {error && <p className="text-red-600">{error}</p>}
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? 'Processing...' : 'Confirm booking'}
          </button>
        </div>
      </form>
    </div>
  );
}
