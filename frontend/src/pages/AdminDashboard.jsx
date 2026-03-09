import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { formatPrice } from '../utils/format';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [cars, setCars] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    api.get('/admin/stats').then(res => setStats(res.data.stats)).catch(() => {});
  }, []);

  useEffect(() => {
    if (activeTab === 'bookings') {
      api.get('/bookings/admin/all').then(res => setBookings(res.data.bookings || [])).catch(() => setBookings([]));
    } else if (activeTab === 'users') {
      api.get('/admin/users').then(res => setUsers(res.data.users || [])).catch(() => setUsers([]));
    } else if (activeTab === 'cars') {
      api.get('/cars').then(res => setCars(res.data.cars || [])).catch(() => setCars([]));
    }
  }, [activeTab]);

  const updateBookingStatus = async (id, status) => {
    try {
      await api.put(`/bookings/admin/${id}`, { status });
      setBookings(b => b.map(x => x._id === id ? { ...x, status } : x));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'bookings', label: 'Bookings' },
    { id: 'cars', label: 'Cars' },
    { id: 'users', label: 'Users' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin dashboard</h1>

      <div className="flex gap-4 mb-8 overflow-x-auto">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap ${activeTab === t.id ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <p className="text-gray-600 text-sm">Total users</p>
            <p className="text-2xl font-bold text-gray-900">{stats.users}</p>
          </div>
          <div className="card p-6">
            <p className="text-gray-600 text-sm">Total cars</p>
            <p className="text-2xl font-bold text-gray-900">{stats.cars}</p>
          </div>
          <div className="card p-6">
            <p className="text-gray-600 text-sm">Bookings</p>
            <p className="text-2xl font-bold text-gray-900">{stats.bookings}</p>
          </div>
          <div className="card p-6">
            <p className="text-gray-600 text-sm">Revenue</p>
            <p className="text-2xl font-bold text-primary-600">{formatPrice(stats.revenue)}</p>
          </div>
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reference</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vehicle</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {bookings.map(b => (
                  <tr key={b._id}>
                    <td className="px-6 py-4 text-sm">{b.bookingReference}</td>
                    <td className="px-6 py-4 text-sm">{b.user?.firstName} {b.user?.lastName}</td>
                    <td className="px-6 py-4 text-sm">{b.car?.make} {b.car?.model}</td>
                    <td className="px-6 py-4 text-sm">{formatPrice(b.totalPrice)}</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 rounded text-xs capitalize bg-gray-100">{b.status}</span></td>
                    <td className="px-6 py-4">
                      {b.status === 'pending' && (
                        <button onClick={() => updateBookingStatus(b._id, 'confirmed')} className="text-primary-600 hover:underline text-sm">Confirm</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'cars' && (
        <div className="space-y-4">
          <Link to="/admin/cars/new" className="btn-primary">Add car</Link>
          <div className="card overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Make / Model</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price/day</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {cars.map(c => (
                  <tr key={c._id}>
                    <td className="px-6 py-4">{c.make} {c.model}</td>
                    <td className="px-6 py-4 capitalize">{c.type}</td>
                    <td className="px-6 py-4">{formatPrice(c.pricePerDay)}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <Link to={`/admin/cars/${c._id}`} className="text-primary-600 hover:underline text-sm">Edit</Link>
                      <button onClick={async () => { if (confirm('Delete this car?')) { try { await api.delete(`/cars/${c._id}`); setCars(prev => prev.filter(x => x._id !== c._id)); } catch (e) { alert('Failed'); } } }} className="text-red-600 hover:underline text-sm">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map(u => (
                <tr key={u._id}>
                  <td className="px-6 py-4">{u.firstName} {u.lastName}</td>
                  <td className="px-6 py-4">{u.email}</td>
                  <td className="px-6 py-4 capitalize">{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
