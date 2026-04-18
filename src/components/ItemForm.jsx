import { useState, useEffect, useRef } from 'react';
import { CATEGORIES } from '../interfaces/Item';
import TagInput from './TagInput';

const emptyForm = { name: '', category: 'Sensor', quantity: 1, price: 0, description: '', tags: [], image: '' };

export default function ItemForm({ onSubmit, editingItem, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm);
  const [imagePreview, setImagePreview] = useState('');
  const fileRef = useRef(null);

  useEffect(() => {
    if (editingItem) {
      setForm({
        name: editingItem.name,
        category: editingItem.category,
        quantity: editingItem.quantity,
        price: editingItem.price || 0,
        description: editingItem.description || '',
        tags: editingItem.tags || [],
        image: editingItem.image || '',
      });
      setImagePreview(editingItem.image || '');
    } else {
      setForm(emptyForm);
      setImagePreview('');
    }
  }, [editingItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: (name === 'quantity' || name === 'price') ? Math.max(0, Number(value)) : value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 500 * 1024) {
      alert('Image must be under 500KB');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm((prev) => ({ ...prev, image: ev.target.result }));
      setImagePreview(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setForm((prev) => ({ ...prev, image: '' }));
    setImagePreview('');
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.category) return;
    onSubmit({ ...form, quantity: Number(form.quantity) });
    if (!editingItem) {
      setForm(emptyForm);
      setImagePreview('');
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const isEditing = !!editingItem;

  return (
    <form
      onSubmit={handleSubmit}
      className="relative glass-card rounded-2xl border border-white/10 p-6 md:p-8 animate-fade-in-up"
      style={{
        background: 'linear-gradient(135deg, rgba(30, 27, 75, 0.8), rgba(49, 46, 129, 0.6))',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Glow accent */}
      <div
        className="absolute -top-px left-1/2 -translate-x-1/2 w-3/4 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #818cf8, transparent)' }}
      />

      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <span className="text-2xl">{isEditing ? '✏️' : '➕'}</span>
        {isEditing ? 'Update Component' : 'Add New Component'}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Product Name */}
        <div className="space-y-1.5">
          <label htmlFor="item-name" className="text-sm font-medium text-text-muted">Product Name</label>
          <input
            id="item-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Arduino Uno R3"
            required
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-text placeholder:text-text-muted/50 outline-none transition-all duration-200 focus:border-primary-light focus:ring-2 focus:ring-primary/30 glass-input"
          />
        </div>

        {/* Category */}
        <div className="space-y-1.5">
          <label htmlFor="item-category" className="text-sm font-medium text-text-muted">Category</label>
          <select
            id="item-category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-text outline-none transition-all duration-200 focus:border-primary-light focus:ring-2 focus:ring-primary/30 appearance-none cursor-pointer glass-input"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%2394a3b8' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Quantity */}
        <div className="space-y-1.5">
          <label htmlFor="item-quantity" className="text-sm font-medium text-text-muted">Quantity</label>
          <input
            id="item-quantity"
            name="quantity"
            type="number"
            min="0"
            value={form.quantity}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-text outline-none transition-all duration-200 focus:border-primary-light focus:ring-2 focus:ring-primary/30 glass-input"
          />
        </div>

        {/* Price */}
        <div className="space-y-1.5">
          <label htmlFor="item-price" className="text-sm font-medium text-text-muted">Price (₺)</label>
          <input
            id="item-price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="0.00"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-text outline-none transition-all duration-200 focus:border-primary-light focus:ring-2 focus:ring-primary/30 glass-input"
          />
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label htmlFor="item-description" className="text-sm font-medium text-text-muted">Description</label>
          <input
            id="item-description"
            name="description"
            type="text"
            value={form.description}
            onChange={handleChange}
            placeholder="Optional description"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-text placeholder:text-text-muted/50 outline-none transition-all duration-200 focus:border-primary-light focus:ring-2 focus:ring-primary/30 glass-input"
          />
        </div>

        {/* Tags */}
        <TagInput tags={form.tags} onChange={(tags) => setForm((prev) => ({ ...prev, tags }))} />

        {/* Image Upload */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-text-muted">Component Image</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="px-3 py-2 rounded-lg text-xs font-medium bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer text-text-muted glass-input"
            >
              📷 {imagePreview ? 'Change' : 'Upload'}
            </button>
            {imagePreview && (
              <>
                <img src={imagePreview} alt="Preview" className="w-10 h-10 rounded-lg object-cover border border-white/10" />
                <button type="button" onClick={clearImage} className="text-xs text-danger hover:text-danger-light cursor-pointer">✕ Remove</button>
              </>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">
        <button
          type="submit"
          className="flex-1 md:flex-none px-8 py-2.5 rounded-lg font-semibold text-white transition-all duration-200 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          style={{
            background: isEditing
              ? 'linear-gradient(135deg, #f59e0b, #d97706)'
              : 'linear-gradient(135deg, #6366f1, #818cf8)',
            boxShadow: isEditing
              ? '0 4px 15px rgba(245,158,11,0.3)'
              : '0 4px 15px rgba(99,102,241,0.3)',
          }}
        >
          {isEditing ? '💾 Update' : '➕ Add Component'}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="px-6 py-2.5 rounded-lg font-semibold border border-white/20 text-text-muted hover:bg-white/5 transition-all duration-200 cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
