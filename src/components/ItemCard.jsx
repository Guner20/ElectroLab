import { useState } from 'react';

const categoryIcons = {
  'Microcontroller': '🔧',
  'Sensor': '📡',
  'Motor & Driver': '⚙️',
  'Display': '🖥️',
  'Communication Module': '📶',
  'Power Supply': '🔋',
  'Cable & Connector': '🔌',
  'Passive Component': '💡',
  'Other': '📦',
};

export default function ItemCard({ item, onEdit, onDelete, onQuantityChange }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);

  const isLowStock = item.quantity <= 2;
  const icon = categoryIcons[item.category] || '📦';

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(item.id), 300);
  };

  return (
    <div
      className={`
        relative group glass-card rounded-xl border p-5 transition-all duration-300
        hover:scale-[1.02] hover:shadow-lg
        ${isDeleting ? 'opacity-0 scale-95' : 'animate-fade-in-up'}
        ${isLowStock ? 'border-danger/40' : 'border-white/10'}
      `}
      style={{
        background: isLowStock
          ? 'linear-gradient(135deg, rgba(239,68,68,0.08), rgba(30,27,75,0.8))'
          : 'linear-gradient(135deg, rgba(37,34,98,0.9), rgba(30,27,75,0.8))',
        backdropFilter: 'blur(10px)',
        boxShadow: isLowStock ? '0 0 20px rgba(239,68,68,0.1)' : 'none',
      }}
    >
      {/* Low stock badge */}
      {isLowStock && (
        <div
          className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full text-xs font-bold text-white bg-danger shadow-lg animate-pulse-glow"
          style={{ boxShadow: '0 0 10px rgba(239,68,68,0.5)' }}
        >
          {item.quantity === 0 ? 'Out of Stock!' : 'Low Stock!'}
        </div>
      )}

      {/* Image */}
      {item.image && (
        <div className="mb-3 rounded-lg overflow-hidden border border-white/10 aspect-video">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-2xl flex-shrink-0">{icon}</span>
          <div className="min-w-0">
            <h3 className="font-semibold text-lg text-text leading-tight truncate">{item.name}</h3>
            <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/20 text-primary-light">
              {item.category}
            </span>
          </div>
        </div>
      </div>

      {/* Quantity Adjustment */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-text-muted">Quantity:</span>
          <span className={`text-2xl font-bold ${isLowStock ? 'text-danger' : 'text-accent'}`}>
            {item.quantity}
          </span>
        </div>
        
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onQuantityChange(item.id, -1)}
            disabled={item.quantity === 0}
            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-lg border border-white/10 bg-white/5 hover:bg-danger/20 hover:text-danger disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            −
          </button>
          <button
            type="button"
            onClick={() => onQuantityChange(item.id, 1)}
            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-lg border border-white/10 bg-white/5 hover:bg-success/20 hover:text-success transition-all cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Price */}
      {item.price > 0 && (
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm text-text-muted">Price:</span>
          <span className="text-lg font-semibold text-success">
            {item.price.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
          </span>
        </div>
      )}

      {/* Description Toggle */}
      {item.description && (
        <div className="mb-3">
          <button
            type="button"
            onClick={() => setShowFullDescription(!showFullDescription)}
            className="text-xs font-semibold text-primary-light hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
          >
            {showFullDescription ? '🔼 Hide Details' : '🔽 Show Details'}
          </button>
          {showFullDescription && (
            <div className="mt-2 text-sm text-text-muted/80 animate-scale-in origin-top">
              {item.description}
            </div>
          )}
        </div>
      )}

      {/* Tags */}
      {item.tags && item.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {item.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-accent/15 text-accent border border-accent/20">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-3 border-t border-white/5">
        <button
          type="button"
          onClick={() => onEdit(item)}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-primary-light bg-primary/10 hover:bg-primary/20 transition-all duration-200 cursor-pointer"
        >
          ✏️ Edit
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-danger bg-danger/10 hover:bg-danger/20 transition-all duration-200 cursor-pointer"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}
