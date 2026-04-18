import { useMemo } from 'react';

const CHART_COLORS = [
  '#818cf8', '#06b6d4', '#f59e0b', '#10b981', '#ef4444',
  '#ec4899', '#8b5cf6', '#14b8a6', '#f97316',
];

function PieChart({ data }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  if (total === 0) return null;

  let cumulative = 0;
  const slices = data.map((d, i) => {
    const startAngle = (cumulative / total) * 360;
    cumulative += d.value;
    const endAngle = (cumulative / total) * 360;
    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    const x1 = 100 + 80 * Math.cos(startRad);
    const y1 = 100 + 80 * Math.sin(startRad);
    const x2 = 100 + 80 * Math.cos(endRad);
    const y2 = 100 + 80 * Math.sin(endRad);

    // Handle full circle case
    if (data.length === 1) {
      return (
        <circle key={i} cx="100" cy="100" r="80" fill={CHART_COLORS[i % CHART_COLORS.length]} />
      );
    }

    return (
      <path
        key={i}
        d={`M100,100 L${x1},${y1} A80,80 0 ${largeArc},1 ${x2},${y2} Z`}
        fill={CHART_COLORS[i % CHART_COLORS.length]}
        stroke="var(--color-bg)"
        strokeWidth="2"
        className="transition-all duration-300 hover:opacity-80"
      >
        <title>{d.label}: {d.value} ({((d.value / total) * 100).toFixed(1)}%)</title>
      </path>
    );
  });

  return (
    <svg viewBox="0 0 200 200" className="w-full max-w-[200px] mx-auto">
      {slices}
      {/* Center hole for donut effect */}
      <circle cx="100" cy="100" r="45" fill="var(--color-bg)" className="transition-colors duration-300" />
      <text x="100" y="95" textAnchor="middle" fill="var(--color-text)" fontSize="20" fontWeight="bold">
        {total}
      </text>
      <text x="100" y="112" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10">
        total
      </text>
    </svg>
  );
}

export default function Dashboard({ items }) {
  const categoryData = useMemo(() => {
    const map = {};
    items.forEach((item) => {
      map[item.category] = (map[item.category] || 0) + item.quantity;
    });
    return Object.entries(map)
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value);
  }, [items]);

  const topItems = useMemo(() => {
    return [...items].sort((a, b) => b.quantity - a.quantity).slice(0, 5);
  }, [items]);

  const lowStockItems = useMemo(() => {
    return items.filter((i) => i.quantity <= 2);
  }, [items]);

  const totalQuantity = items.reduce((s, i) => s + i.quantity, 0);
  const uniqueCategories = new Set(items.map((i) => i.category)).size;
  const allTags = [...new Set(items.flatMap((i) => i.tags || []))];

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Components', value: items.length, icon: '📦', color: '#818cf8' },
          { label: 'Total Quantity', value: totalQuantity, icon: '🔢', color: '#06b6d4' },
          { label: 'Categories', value: uniqueCategories, icon: '📂', color: '#f59e0b' },
          { label: 'Low Stock', value: lowStockItems.length, icon: '⚠️', color: '#ef4444' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="glass-card rounded-xl border border-white/10 p-4 text-center animate-scale-in"
            style={{
              background: `linear-gradient(135deg, ${stat.color}10, ${stat.color}05)`,
              borderColor: `${stat.color}30`,
            }}
          >
            <span className="text-2xl">{stat.icon}</span>
            <p className="text-2xl font-bold mt-1" style={{ color: stat.color }}>{stat.value}</p>
            <p className="text-xs text-text-muted mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div
          className="glass-card rounded-xl border border-white/10 p-6"
          style={{ background: 'linear-gradient(135deg, var(--color-surface), var(--color-bg))' }}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">📊 Stock by Category</h3>
          {categoryData.length > 0 ? (
            <div className="flex flex-col items-center gap-4">
              <PieChart data={categoryData} />
              <div className="flex flex-wrap gap-2 justify-center">
                {categoryData.map((d, i) => (
                  <span key={d.label} className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                    {d.label} ({d.value})
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-text-muted text-center py-8">No data to display</p>
          )}
        </div>

        {/* Top Items */}
        <div
          className="glass-card rounded-xl border border-white/10 p-6"
          style={{ background: 'linear-gradient(135deg, var(--color-surface), var(--color-bg))' }}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">🏆 Top 5 Components</h3>
          {topItems.length > 0 ? (
            <div className="space-y-3">
              {topItems.map((item, i) => {
                const pct = totalQuantity > 0 ? (item.quantity / totalQuantity) * 100 : 0;
                return (
                  <div key={item.id} className="flex items-center gap-3">
                    <span className="text-sm font-bold text-text-muted w-5">{i + 1}.</span>
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-text">{item.name}</span>
                        <span className="text-accent font-bold">{item.quantity}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${pct}%`,
                            background: `linear-gradient(90deg, ${CHART_COLORS[i]}, ${CHART_COLORS[i]}88)`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-text-muted text-center py-8">No data to display</p>
          )}
        </div>
      </div>

      {/* Low Stock Alert & Tags Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low Stock */}
        <div
          className="glass-card rounded-xl border border-white/10 p-6"
          style={{
            background: lowStockItems.length > 0
              ? 'linear-gradient(135deg, rgba(239,68,68,0.05), var(--color-bg))'
              : 'linear-gradient(135deg, var(--color-surface), var(--color-bg))',
            borderColor: lowStockItems.length > 0 ? 'rgba(239,68,68,0.2)' : undefined,
          }}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">🔴 Low Stock Alerts</h3>
          {lowStockItems.length > 0 ? (
            <div className="space-y-2">
              {lowStockItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between px-3 py-2 rounded-lg bg-danger/5 border border-danger/10">
                  <span className="text-sm font-medium">{item.name}</span>
                  <span className="text-danger font-bold text-sm">{item.quantity} left</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-text-muted text-center py-8 text-sm">✅ All items are well-stocked!</p>
          )}
        </div>

        {/* Tags Overview */}
        <div
          className="glass-card rounded-xl border border-white/10 p-6"
          style={{ background: 'linear-gradient(135deg, var(--color-surface), var(--color-bg))' }}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">🏷️ All Tags</h3>
          {allTags.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {allTags.map((tag) => {
                const count = items.filter((i) => (i.tags || []).includes(tag)).length;
                return (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-accent/15 text-accent border border-accent/20">
                    {tag} ({count})
                  </span>
                );
              })}
            </div>
          ) : (
            <p className="text-text-muted text-center py-8 text-sm">No tags created yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
