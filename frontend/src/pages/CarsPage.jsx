import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import CarCard from '../components/CarCard';
import { formatPrice } from '../utils/format';

const CAR_TYPES = ['sedan', 'suv', 'hatchback', 'pickup', 'van', 'luxury', 'compact'];

export default function CarsPage() {
  const [searchParams] = useSearchParams();
  const [cars, setCars] = useState([]);
  const [makes, setMakes] = useState([]);
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    make: searchParams.get('make') || '',
    type: searchParams.get('type') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    transmission: searchParams.get('transmission') || '',
    location: searchParams.get('location') || '',
  });

  useEffect(() => {
    api.get('/cars/filters').then(res => {
      setMakes(res.data.makes || []);
      setTypes(res.data.types || CAR_TYPES);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
    api.get(`/cars?${params.toString()}`)
      .then(res => setCars(res.data.cars || []))
      .catch(() => setCars([]))
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Our vehicles</h1>
      <p className="text-gray-600 mb-8">Browse our range of cars available across Uganda</p>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow p-6 sticky top-24">
            <h3 className="font-bold text-gray-900 mb-4">Filters</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Make</label>
                <select
                  value={filters.make}
                  onChange={e => setFilters(f => ({ ...f, make: e.target.value }))}
                  className="input-field"
                >
                  <option value="">All makes</option>
                  {makes.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={filters.type}
                  onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}
                  className="input-field"
                >
                  <option value="">All types</option>
                  {types.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Transmission</label>
                <select
                  value={filters.transmission}
                  onChange={e => setFilters(f => ({ ...f, transmission: e.target.value }))}
                  className="input-field"
                >
                  <option value="">Any</option>
                  <option value="manual">Manual</option>
                  <option value="automatic">Automatic</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <select
                  value={filters.location}
                  onChange={e => setFilters(f => ({ ...f, location: e.target.value }))}
                  className="input-field"
                >
                  <option value="">All locations</option>
                  <option value="Kampala">Kampala</option>
                  <option value="Entebbe">Entebbe</option>
                  <option value="Jinja">Jinja</option>
                  <option value="Mbarara">Mbarara</option>
                  <option value="Gulu">Gulu</option>
                  <option value="Fort Portal">Fort Portal</option>
                  <option value="Mbale">Mbale</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price range (UGX/day)</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value }))}
                    className="input-field"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value }))}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => <div key={i} className="h-64 bg-gray-200 rounded-xl animate-pulse" />)}
            </div>
          ) : cars.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <p className="text-lg">No cars match your filters.</p>
              <button onClick={() => setFilters({})} className="mt-4 text-primary-600 hover:underline">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars.map(car => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
