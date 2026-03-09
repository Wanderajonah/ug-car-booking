import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">About us</h1>
      <p className="text-gray-600 mb-12">Uganda Car Rental is your trusted partner for car hire across Uganda.</p>

      <div className="prose prose-lg max-w-none">
        <h2>Why choose us?</h2>
        <ul className="space-y-4 my-6">
          <li className="flex gap-3">
            <span className="text-primary-600 font-bold">•</span>
            <span><strong>Transparent pricing</strong> — All prices in UGX with no hidden costs</span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary-600 font-bold">•</span>
            <span><strong>Nationwide coverage</strong> — Pick up from Kampala, Entebbe, Jinja, Mbarara and more</span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary-600 font-bold">•</span>
            <span><strong>Local payment options</strong> — MTN Mobile Money, Airtel Money, and bank cards</span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary-600 font-bold">•</span>
            <span><strong>Quality fleet</strong> — Well-maintained Toyota, Nissan, Honda and more</span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary-600 font-bold">•</span>
            <span><strong>Insurance included</strong> — Comprehensive cover as standard</span>
          </li>
        </ul>

        <h2>What we do</h2>
        <p className="text-gray-600">We offer car and van hire across Uganda, from compact city cars to rugged SUVs and pickups. Whether you need a vehicle for business, family trips, or airport transfers, we have the right car for you.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
          <Link to="/cars" className="card p-6 hover:shadow-lg transition group">
            <h3 className="font-bold text-lg group-hover:text-primary-600">Car hire</h3>
            <p className="text-gray-600 mt-2">View our range of vehicles</p>
          </Link>
          <Link to="/contact" className="card p-6 hover:shadow-lg transition group">
            <h3 className="font-bold text-lg group-hover:text-primary-600">Contact us</h3>
            <p className="text-gray-600 mt-2">Get in touch</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
