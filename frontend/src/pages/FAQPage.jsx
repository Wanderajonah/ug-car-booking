import { useState } from 'react';

const faqs = [
  { q: 'What payment methods do you accept?', a: 'We accept MTN Mobile Money, Airtel Money, Visa, Mastercard, and cash on pickup. All prices are in Ugandan Shillings (UGX).' },
  { q: 'What locations do you serve?', a: 'We have pickup points in Kampala, Entebbe (including Entebbe Airport), Jinja, Mbarara, Gulu, Fort Portal, and Mbale.' },
  { q: 'What is included in the rental price?', a: 'Our price includes comprehensive insurance, VAT, and roadside assistance. For rentals of 4 days or more, unlimited mileage is included.' },
  { q: 'What documents do I need to hire a car?', a: 'You need a valid driving licence (Ugandan or international), proof of identity (passport or national ID), and a valid phone number for contact.' },
  { q: 'Can I pick up at one location and return at another?', a: 'Yes. We allow different pickup and drop-off locations. An additional charge may apply for one-way rentals.' },
  { q: 'What is the minimum age to rent?', a: 'Drivers must be at least 23 years of age and have held a valid licence for at least one year.' },
  { q: 'Do you have automatic transmission cars?', a: 'Yes. We have a wide selection of automatic vehicles. Filter by transmission when browsing our fleet.' },
  { q: 'How do I cancel or modify my booking?', a: 'Log in to your account and go to My Bookings. You can cancel eligible bookings from there. For modifications, please contact us.' },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">FAQs</h1>
      <p className="text-gray-600 mb-12">Frequently asked questions about car hire in Uganda</p>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="card overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition"
            >
              <span className="font-medium text-gray-900">{faq.q}</span>
              <svg className={`w-5 h-5 text-gray-500 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === i && (
              <div className="px-6 py-4 bg-gray-50 border-t text-gray-600">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
