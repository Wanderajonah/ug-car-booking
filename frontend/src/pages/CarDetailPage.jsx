import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { formatPrice } from '../utils/format';

export default function CarDetailPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/cars/${id}`).then(res => setCar(res.data.car)).catch(() => setCar(null)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div></div>;
  if (!car) return <div className="max-w-7xl mx-auto px-4 py-16 text-center"><p className="text-xl">Car not found.</p><Link to="/cars" className="text-primary-600 hover:underline">Back to cars</Link></div>;

  const imageUrl = car.images?.[0] || `https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=500&fit=crop`;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="aspect-video rounded-xl overflow-hidden bg-gray-200">
            <img src={imageUrl} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
          </div>
          <div className="mt-6">
            <h1 className="text-3xl font-bold text-gray-900">{car.make} {car.model}</h1>
            <p className="text-gray-600 mt-2 capitalize">{car.type} • {car.transmission} • {car.fuelType}</p>
            {car.description && <p className="mt-4 text-gray-600">{car.description}</p>}
            {car.features?.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-gray-900 mb-2">Features</h3>
                <ul className="flex flex-wrap gap-2">
                  {car.features.map((f, i) => (
                    <li key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm">{f}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
            <div className="text-2xl font-bold text-primary-600">{formatPrice(car.pricePerDay)}</div>
            <p className="text-sm text-gray-500">per day</p>
            {car.pricePerWeek && (
              <p className="mt-2 text-gray-600">{formatPrice(car.pricePerWeek)} per week</p>
            )}
            <div className="mt-6 space-y-2 text-sm">
              <p><span className="font-medium">Seats:</span> {car.seats}</p>
              <p><span className="font-medium">Doors:</span> {car.doors}</p>
              <p><span className="font-medium">Year:</span> {car.year}</p>
              <p><span className="font-medium">Available at:</span> {car.availableLocations?.join(', ') || 'N/A'}</p>
            </div>
            <Link to={`/cars/${car._id}/book`} className="btn-primary w-full mt-6 block text-center">Book now</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
