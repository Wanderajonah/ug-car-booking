import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/format';

export default function CarCard({ car }) {
  const imageUrl = car.images?.[0] || `https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=250&fit=crop`;

  return (
    <Link to={`/cars/${car._id}`} className="card overflow-hidden group">
      <div className="aspect-[4/3] overflow-hidden bg-gray-200">
        <img
          src={imageUrl}
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 group-hover:text-primary-600 transition">{car.make} {car.model}</h3>
        <p className="text-sm text-gray-600 capitalize">{car.type} • {car.transmission}</p>
        <div className="mt-3 flex justify-between items-center">
          <span className="font-bold text-primary-600">{formatPrice(car.pricePerDay)}</span>
          <span className="text-sm text-gray-500">/day</span>
        </div>
      </div>
    </Link>
  );
}
