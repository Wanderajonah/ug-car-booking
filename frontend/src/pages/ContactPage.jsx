import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ title: 'Mr', firstName: '', lastName: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact us</h1>
      <p className="text-gray-600 mb-8">Get in touch with our team</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-bold mb-4">Send an enquiry</h2>
          {submitted ? (
            <div className="bg-green-50 text-green-800 p-6 rounded-lg">Thank you! We'll get back to you soon.</div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <select value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="input-field">
                    <option>Mr</option><option>Mrs</option><option>Miss</option><option>Ms</option><option>Dr</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First name *</label>
                  <input type="text" value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last name *</label>
                  <input type="text" value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} className="input-field" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone (optional)</label>
                <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} className="input-field">
                  <option>General Enquiry</option><option>Feedback</option><option>Complaint</option><option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} className="input-field" rows={5} required />
              </div>
              <button type="submit" className="btn-primary">Send enquiry</button>
            </form>
          )}
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Book a vehicle or general enquiries</h2>
          <p className="text-gray-600 mb-2">Tel: <a href="tel:+256700123456" className="text-primary-600 hover:underline">+256 700 123 456</a></p>
          <p className="text-gray-600 mb-6">Email: <a href="mailto:info@ugandacarrental.com" className="text-primary-600 hover:underline">info@ugandacarrental.com</a></p>

          <h2 className="text-xl font-bold mb-4">Our locations</h2>
          <ul className="space-y-2 text-gray-600">
            <li>Kampala City Centre</li>
            <li>Entebbe Airport</li>
            <li>Jinja</li>
            <li>Mbarara</li>
            <li>Gulu</li>
            <li>Fort Portal</li>
            <li>Mbale</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
