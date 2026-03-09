import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const CAR_TYPES = ['sedan', 'suv', 'hatchback', 'pickup', 'van', 'luxury', 'compact'];

export default function AdminCarForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [form, setForm] = useState({
    make: '', model: '', year: new Date().getFullYear(), type: 'sedan', transmission: 'manual', fuelType: 'petrol',
    seats: 5, doors: 4, pricePerDay: 0, pricePerWeek: 0, description: '', isAvailable: true, isFeatured: false,
    features: [], availableLocations: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara'],
    images: []
  });
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      api.get(`/cars/${id}`).then(res => {
        const c = res.data.car;
        setForm({
          make: c.make || '', model: c.model || '', year: c.year || new Date().getFullYear(), type: c.type || 'sedan',
          transmission: c.transmission || 'manual', fuelType: c.fuelType || 'petrol', seats: c.seats || 5, doors: c.doors || 4,
          pricePerDay: c.pricePerDay || 0, pricePerWeek: c.pricePerWeek || 0, description: c.description || '',
          isAvailable: c.isAvailable !== false, isFeatured: c.isFeatured || false,
          features: c.features || [], availableLocations: c.availableLocations || ['Kampala', 'Entebbe', 'Jinja', 'Mbarara'],
          images: c.images && c.images.length ? c.images : []
        });
      }).finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, images: form.images.filter(url => url && url.trim()) };
      if (isEdit) {
        await api.put(`/cars/${id}`, payload);
      } else {
        await api.post('/cars', payload);
      }
      navigate('/admin');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  const removeImage = (index) => setForm(f => ({ ...f, images: f.images.filter((_, i) => i !== index) }));

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const fd = new FormData();
    files.slice(0, 5 - form.images.length).forEach(f => fd.append('images', f));
    try {
      const res = await api.post('/upload/car-images', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setForm(f => ({ ...f, images: [...f.images, ...(res.data.urls || [])] }));
    } catch (err) {
      alert(err.response?.data?.message || 'Upload failed');
    }
    e.target.value = '';
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div></div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{isEdit ? 'Edit car' : 'Add car'}</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Make</label>
            <input type="text" value={form.make} onChange={e => setForm(f => ({ ...f, make: e.target.value }))} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
            <input type="text" value={form.model} onChange={e => setForm(f => ({ ...f, model: e.target.value }))} className="input-field" required />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
            <input type="number" value={form.year} onChange={e => setForm(f => ({ ...f, year: +e.target.value }))} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="input-field">
              {CAR_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Transmission</label>
            <select value={form.transmission} onChange={e => setForm(f => ({ ...f, transmission: e.target.value }))} className="input-field">
              <option value="manual">Manual</option>
              <option value="automatic">Automatic</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Seats</label>
            <input type="number" value={form.seats} onChange={e => setForm(f => ({ ...f, seats: +e.target.value }))} className="input-field" min={2} max={15} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Doors</label>
            <input type="number" value={form.doors} onChange={e => setForm(f => ({ ...f, doors: +e.target.value }))} className="input-field" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price per day (UGX)</label>
            <input type="number" value={form.pricePerDay || ''} onChange={e => setForm(f => ({ ...f, pricePerDay: +e.target.value || 0 }))} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price per week (UGX)</label>
            <input type="number" value={form.pricePerWeek || ''} onChange={e => setForm(f => ({ ...f, pricePerWeek: +e.target.value || 0 }))} className="input-field" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="input-field" rows={3} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Car images</label>
          <p className="text-xs text-gray-500 mb-2">Upload photos (JPEG, PNG, GIF, WebP). Max 5MB each. First image is the main photo.</p>
          <label className="inline-block">
            <input
              type="file"
              accept="image/jpeg,image/png,image/gif,image/webp"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
            <span className="btn-secondary cursor-pointer inline-block py-2 px-4">Choose images</span>
          </label>
          {form.images.length > 0 && (
            <div className="mt-4 flex gap-3 flex-wrap">
              {form.images.map((url, i) => (
                <div key={i} className="relative group">
                  <div className="w-24 h-24 rounded-lg overflow-hidden border bg-gray-100">
                    <img src={url} alt={`Car ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-sm leading-none opacity-0 group-hover:opacity-100 transition"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.isAvailable} onChange={e => setForm(f => ({ ...f, isAvailable: e.target.checked }))} />
            Available
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.isFeatured} onChange={e => setForm(f => ({ ...f, isFeatured: e.target.checked }))} />
            Featured
          </label>
        </div>
        <div className="flex gap-4">
          <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save'}</button>
          <button type="button" onClick={() => navigate('/admin')} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </div>
  );
}
