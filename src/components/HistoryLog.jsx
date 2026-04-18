export default function HistoryLog({ history }) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in-up">
        <span className="text-6xl mb-4">📝</span>
        <h3 className="text-xl font-semibold text-text-muted mb-2">No Activity Yet</h3>
        <p className="text-text-muted/60 text-sm text-center max-w-md">
          Stock changes and activity will appear here.
        </p>
      </div>
    );
  }

  const actionConfig = {
    add: { icon: '➕', color: '#10b981', label: 'Added' },
    update: { icon: '✏️', color: '#f59e0b', label: 'Updated' },
    delete: { icon: '🗑️', color: '#ef4444', label: 'Deleted' },
    import: { icon: '📥', color: '#06b6d4', label: 'Imported' },
  };

  return (
    <div className="space-y-2 animate-fade-in-up">
      <div className="relative pl-6">
        {/* Timeline line */}
        <div className="absolute left-[11px] top-2 bottom-2 w-px bg-white/10" />

        {history.slice().reverse().map((entry, i) => {
          const config = actionConfig[entry.action] || actionConfig.add;
          const date = new Date(entry.timestamp);
          const timeStr = date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
          const dateStr = date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });

          return (
            <div key={i} className="relative flex items-start gap-3 pb-4 animate-slide-in" style={{ animationDelay: `${i * 0.03}s` }}>
              {/* Timeline dot */}
              <div
                className="absolute left-[-16px] top-1.5 w-3 h-3 rounded-full border-2"
                style={{ borderColor: config.color, background: `${config.color}33` }}
              />

              {/* Content */}
              <div
                className="flex-1 glass-card rounded-lg border border-white/10 px-4 py-3"
                style={{ background: `linear-gradient(135deg, ${config.color}08, transparent)` }}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-medium flex items-center gap-1.5">
                    <span>{config.icon}</span>
                    <span style={{ color: config.color }}>{config.label}</span>
                  </span>
                  <span className="text-xs text-text-muted">{dateStr} {timeStr}</span>
                </div>
                <p className="text-sm text-text-muted">{entry.details}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
