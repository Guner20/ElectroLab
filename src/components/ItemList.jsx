import ItemCard from './ItemCard';

export default function ItemList({ items, onEdit, onDelete, onQuantityChange, hasSearched }) {
  // Search-to-show: if user hasn't searched yet, show prompt
  if (!hasSearched) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in-up">
        <span className="text-6xl mb-4">🔍</span>
        <h3 className="text-xl font-semibold text-text-muted mb-2">Search to Discover</h3>
        <p className="text-text-muted/60 text-sm text-center max-w-md">
          Type a component name or select a category filter to browse your inventory.
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in-up">
        <span className="text-6xl mb-4">🔬</span>
        <h3 className="text-xl font-semibold text-text-muted mb-2">No Components Found</h3>
        <p className="text-text-muted/60 text-sm text-center max-w-md">
          No matches for your search. Try a different keyword or category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item, index) => (
        <div key={item.id} style={{ animationDelay: `${index * 0.05}s` }}>
          <ItemCard item={item} onEdit={onEdit} onDelete={onDelete} onQuantityChange={onQuantityChange} />
        </div>
      ))}
    </div>
  );
}
