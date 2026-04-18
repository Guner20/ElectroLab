import { useState, useEffect, useMemo } from 'react';
import ItemForm from '../components/ItemForm';
import ItemList from '../components/ItemList';
import Dashboard from '../components/Dashboard';
import HistoryLog from '../components/HistoryLog';
import ExportImport from '../components/ExportImport';
import ThemeToggle from '../components/ThemeToggle';
import { createItem, CATEGORIES } from '../interfaces/Item';
import { useToast } from '../context/ToastContext';

const STORAGE_KEY = 'lab-inventory-items';
const HISTORY_KEY = 'lab-inventory-history';

function loadFromStorage(key, fallback = []) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

const TABS = [
  { id: 'inventory', label: '📦 Inventory', icon: '📦' },
  { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
  { id: 'history', label: '📝 History', icon: '📝' },
];

export default function Home() {
  const [items, setItems] = useState(() => loadFromStorage(STORAGE_KEY));
  const [history, setHistory] = useState(() => loadFromStorage(HISTORY_KEY));
  const [editingItem, setEditingItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [activeTab, setActiveTab] = useState('inventory');
  const { addToast } = useToast();

  // Persist items
  useEffect(() => { saveToStorage(STORAGE_KEY, items); }, [items]);
  useEffect(() => { saveToStorage(HISTORY_KEY, history); }, [history]);

  // ---- History logger ----
  const logAction = (action, details) => {
    setHistory((prev) => [...prev, { action, details, timestamp: new Date().toISOString() }]);
  };

  // ---- CRUD handlers ----
  const handleAddOrUpdate = (formData) => {
    if (editingItem) {
      const changes = [];
      if (editingItem.name !== formData.name) changes.push(`name → "${formData.name}"`);
      if (editingItem.category !== formData.category) changes.push(`category → ${formData.category}`);
      if (editingItem.quantity !== formData.quantity) changes.push(`qty: ${editingItem.quantity} → ${formData.quantity}`);

      setItems((prev) =>
        prev.map((i) =>
          i.id === editingItem.id
            ? { ...i, ...formData }
            : i
        )
      );
      logAction('update', `Updated "${formData.name}"${changes.length ? ': ' + changes.join(', ') : ''}`);
      addToast(`"${formData.name}" updated successfully`, 'success');

      // Low stock notification
      if (formData.quantity <= 2) {
        addToast(`⚠️ "${formData.name}" is low on stock (${formData.quantity} left)`, 'warning', 4000);
      }

      setEditingItem(null);
    } else {
      const newItem = createItem(formData);
      setItems((prev) => [newItem, ...prev]);
      logAction('add', `Added "${formData.name}" (${formData.category}, qty: ${formData.quantity})`);
      addToast(`"${formData.name}" added to inventory`, 'success');

      if (formData.quantity <= 2) {
        addToast(`⚠️ "${formData.name}" is low on stock (${formData.quantity} left)`, 'warning', 4000);
      }
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setActiveTab('inventory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    const item = items.find((i) => i.id === id);
    setItems((prev) => prev.filter((i) => i.id !== id));
    if (editingItem?.id === id) setEditingItem(null);
    if (item) {
      logAction('delete', `Deleted "${item.name}" (${item.category}, qty: ${item.quantity})`);
      addToast(`"${item.name}" removed from inventory`, 'error');
    }
  };

  const handleQuickQuantityChange = (id, delta) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          if (newQty === item.quantity) return item;

          const actionLabel = delta > 0 ? 'Increased' : 'Decreased';
          logAction('update', `${actionLabel} "${item.name}" qty: ${item.quantity} → ${newQty}`);
          addToast(`"${item.name}" quantity ${delta > 0 ? 'increased' : 'decreased'} to ${newQty}`, 'info');

          if (newQty <= 2 && item.quantity > 2) {
            addToast(`⚠️ "${item.name}" is now low on stock (${newQty} left)`, 'warning', 4000);
          } else if (newQty === 0) {
            addToast(`🚨 "${item.name}" is OUT OF STOCK!`, 'error', 5000);
          }

          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const handleCancelEdit = () => setEditingItem(null);

  const handleImport = (importedItems) => {
    // Merge: add new items (by id) and update existing ones
    const existingIds = new Set(items.map((i) => i.id));
    let added = 0;
    let updated = 0;

    const merged = [...items];
    importedItems.forEach((imp) => {
      // Ensure required fields
      if (!imp.name || !imp.category) return;
      if (!imp.id) imp.id = crypto.randomUUID();
      if (!imp.tags) imp.tags = [];
      if (!imp.image) imp.image = '';
      if (!imp.price) imp.price = 0;
      if (!imp.createdAt) imp.createdAt = new Date().toISOString();

      if (existingIds.has(imp.id)) {
        const idx = merged.findIndex((i) => i.id === imp.id);
        if (idx !== -1) { merged[idx] = imp; updated++; }
      } else {
        merged.unshift(imp);
        added++;
      }
    });

    setItems(merged);
    logAction('import', `Imported ${added} new, ${updated} updated out of ${importedItems.length} items`);
    addToast(`Imported ${importedItems.length} items (${added} new, ${updated} updated)`, 'info');
  };

  // ---- Filtering ----
  const hasSearched = searchQuery.trim() !== '' || filterCategory !== 'All';

  const filteredItems = useMemo(() => {
    if (!hasSearched) return [];
    return items.filter((item) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = item.name.toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q) ||
        (item.tags || []).some((t) => t.includes(q));
      const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [items, searchQuery, filterCategory, hasSearched]);

  // ---- Stats ----
  const totalItems = items.length;
  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
  const lowStockCount = items.filter((i) => i.quantity <= 2).length;

  return (
    <div className="min-h-screen transition-colors duration-300">
      {/* Header */}
      <header
        className="relative border-b border-white/10 glass-header"
        style={{
          background: 'linear-gradient(135deg, rgba(30,27,75,0.95), rgba(15,13,46,0.95))',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">⚡</span>
              <div>
                <h1
                  className="text-2xl sm:text-3xl font-extrabold bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(135deg, #818cf8, #06b6d4)' }}
                >
                  ElectroLab
                </h1>
                <p className="text-sm text-text-muted mt-0.5">Personal Inventory Tracking</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Stats badges */}
              <div className="flex gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
                  <span className="text-xs text-text-muted">Items</span>
                  <span className="text-lg font-bold text-primary-light">{totalItems}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20">
                  <span className="text-xs text-text-muted">Qty</span>
                  <span className="text-lg font-bold text-accent">{totalQuantity}</span>
                </div>
                {lowStockCount > 0 && (
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-danger/10 border border-danger/20 animate-pulse-glow">
                    <span className="text-xs text-text-muted">Low</span>
                    <span className="text-lg font-bold text-danger">{lowStockCount}</span>
                  </div>
                )}
              </div>

              {/* Theme toggle */}
              <ThemeToggle />
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-1 mt-5 -mb-6 relative z-10">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-4 py-2.5 rounded-t-lg text-sm font-medium transition-all duration-200 cursor-pointer
                  ${activeTab === tab.id
                    ? 'bg-white/10 text-primary-light border-b-2 border-primary-light'
                    : 'text-text-muted hover:text-text hover:bg-white/5'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <>
            {/* Add/Edit Form */}
            <ItemForm
              onSubmit={handleAddOrUpdate}
              editingItem={editingItem}
              onCancelEdit={handleCancelEdit}
            />

            {/* Tools Bar */}
            <div
              className="flex flex-col sm:flex-row gap-3 p-4 rounded-xl border border-white/10 glass-card"
              style={{
                background: 'linear-gradient(135deg, rgba(30,27,75,0.6), rgba(49,46,129,0.4))',
                backdropFilter: 'blur(10px)',
              }}
            >
              {/* Search */}
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">🔍</span>
                <input
                  id="search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search components by name, description, or tag..."
                  className="w-full rounded-lg border border-white/10 bg-white/5 pl-10 pr-4 py-2.5 text-text placeholder:text-text-muted/50 outline-none transition-all duration-200 focus:border-primary-light focus:ring-2 focus:ring-primary/30 glass-input"
                />
              </div>

              {/* Category filter */}
              <select
                id="category-filter"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-text outline-none transition-all duration-200 focus:border-primary-light focus:ring-2 focus:ring-primary/30 appearance-none cursor-pointer min-w-[180px] glass-input"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%2394a3b8' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              {/* Export/Import */}
              <ExportImport items={items} onImport={handleImport} />
            </div>

            {/* Results count */}
            {hasSearched && (
              <div className="flex items-center justify-between">
                <p className="text-sm text-text-muted">
                  Found <span className="text-primary-light font-semibold">{filteredItems.length}</span>{' '}
                  {filteredItems.length === 1 ? 'component' : 'components'}
                </p>
              </div>
            )}

            {/* Item List */}
            <ItemList items={filteredItems} onEdit={handleEdit} onDelete={handleDelete} onQuantityChange={handleQuickQuantityChange} hasSearched={hasSearched} />
          </>
        )}

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && <Dashboard items={items} />}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">📝 Activity History</h2>
              {history.length > 0 && (
                <button
                  onClick={() => { setHistory([]); addToast('History cleared', 'info'); }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-danger bg-danger/10 border border-danger/20 hover:bg-danger/20 transition-all cursor-pointer"
                >
                  🗑️ Clear History
                </button>
              )}
            </div>
            <HistoryLog history={history} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-6 mt-12">
        <p className="text-center text-xs text-text-muted/40">
          ElectroLab &copy; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
