import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LOCATIONS, TIME_SLOTS } from '../utils/format';
import api from '../services/api';
import CarCard from '../components/CarCard';

export default function HomePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState({
    pickupLocation: '',
    dropoffLocation: '',
    pickupDate: '',
    pickupTime: '09:00',
    returnDate: '',
    returnTime: '09:00',
  });
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/cars?featured=true').then(res => setFeaturedCars(res.data.cars || [])).catch(() => setFeaturedCars([])).finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.pickupLocation) params.set('location', search.pickupLocation);
    if (search.pickupDate) params.set('pickupDate', search.pickupDate);
    if (search.returnDate) params.set('returnDate', search.returnDate);
    navigate(`/cars?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1920')] bg-cover bg-center opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 animate-fade-in">
              Book your car rental in Uganda today
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Quality vehicles across Kampala, Entebbe, Jinja, Mbarara and more. Transparent pricing in UGX. MTN & Airtel Mobile Money accepted.
            </p>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="relative -mt-12 z-10 max-w-6xl mx-auto px-4">
        <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-xl p-6 lg:p-8 card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Start your booking</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pick up</label>
              <div className="space-y-2">
                <select
                  value={search.pickupLocation}
                  onChange={e => setSearch(s => ({ ...s, pickupLocation: e.target.value }))}
                  className="input-field"
                >
                  <option value="">Select location</option>
                  {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <input type="date" value={search.pickupDate} onChange={e => setSearch(s => ({ ...s, pickupDate: e.target.value }))} className="input-field" />
                  <select value={search.pickupTime} onChange={e => setSearch(s => ({ ...s, pickupTime: e.target.value }))} className="input-field">
                    {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Return</label>
              <div className="space-y-2">
                <select
                  value={search.dropoffLocation}
                  onChange={e => setSearch(s => ({ ...s, dropoffLocation: e.target.value }))}
                  className="input-field"
                >
                  <option value="">Select location</option>
                  {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <input type="date" value={search.returnDate} onChange={e => setSearch(s => ({ ...s, returnDate: e.target.value }))} className="input-field" />
                  <select value={search.returnTime} onChange={e => setSearch(s => ({ ...s, returnTime: e.target.value }))} className="input-field">
                    {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-end">
              <button type="submit" className="btn-primary w-full">Search</button>
            </div>
          </div>
        </form>
      </section>

      {/* Price includes */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">Our price includes</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {['No hidden costs', 'Unlimited mileage (4+ days)', 'Roadside assistance', 'Insurance & VAT'].map((item, i) => (
              <div key={i} className="text-center p-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 text-primary-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <p className="font-medium text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured vehicles</h2>
          <p className="text-gray-600 mb-8">Popular choices for Uganda</p>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1,2,3,4].map(i => <div key={i} className="h-64 bg-gray-200 rounded-xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {(featuredCars.length ? featuredCars : []).slice(0, 8).map(car => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          )}
          {!loading && featuredCars.length === 0 && (
            <p className="text-gray-500">No featured cars yet. <Link to="/cars" className="text-primary-600 hover:underline">Browse all cars</Link></p>
          )}
          <div className="mt-8 text-center">
            <Link to="/cars" className="btn-secondary">View all vehicles</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Get all the latest updates and exclusive offers</h2>
          <p className="mb-6">Subscribe to our newsletter for car hire deals and tips</p>
          <form className="max-w-md mx-auto flex gap-2">
            <input type="email" placeholder="Your email" className="flex-1 px-4 py-3 rounded-lg text-gray-900" />
            <button type="submit" className="btn-secondary bg-white text-primary-600 border-0">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}
