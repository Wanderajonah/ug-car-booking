import { Link } from 'react-router-dom';

export default function Footer() {
  const locations = [
    'Kampala', 'Entebbe', 'Jinja', 'Mbarara', 'Gulu', 'Fort Portal', 'Mbale',
    'Entebbe Airport', 'Kampala City Centre'
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">U</div>
              <span className="font-bold text-xl text-white">Uganda Car Rental</span>
            </div>
            <p className="text-sm mb-4">Your trusted car hire partner across Uganda. Quality vehicles, transparent pricing, and excellent service.</p>
            <p className="text-sm">Rental: <a href="tel:+256700123456" className="text-primary-400 hover:underline">+256 700 123 456</a></p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-white transition">About</Link></li>
              <li><Link to="/cars" className="hover:text-white transition">Our Cars</Link></li>
              <li><Link to="/faq" className="hover:text-white transition">FAQs</Link></li>
              <li><Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Our Locations</h4>
            <ul className="space-y-1 text-sm">
              {locations.slice(0, 6).map(loc => (
                <li key={loc}><Link to={`/cars?location=${loc}`} className="hover:text-white transition">{loc}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Payment Methods</h4>
            <ul className="space-y-2 text-sm">
              <li>MTN Mobile Money</li>
              <li>Airtel Money</li>
              <li>Visa / Mastercard</li>
              <li>Cash on Pickup</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© {new Date().getFullYear()} Uganda Car Rental. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link>
            <Link to="/contact" className="hover:text-white transition">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
