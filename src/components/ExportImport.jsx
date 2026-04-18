import { useRef } from 'react';

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ExportImport({ items, onImport }) {
  const fileInputRef = useRef(null);

  const handleExportJSON = () => {
    const data = JSON.stringify(items, null, 2);
    downloadFile(data, 'lab-inventory.json', 'application/json');
  };

  const handleExportCSV = () => {
    const headers = ['Name', 'Category', 'Quantity', 'Price', 'Description', 'Tags', 'Created At'];
    const rows = items.map((item) => [
      `"${item.name}"`,
      `"${item.category}"`,
      item.quantity,
      item.price || 0,
      `"${(item.description || '').replace(/"/g, '""')}"`,
      `"${(item.tags || []).join(', ')}"`,
      `"${item.createdAt}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    downloadFile(csv, 'lab-inventory.csv', 'text/csv');
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (Array.isArray(data)) {
          onImport(data);
        } else {
          alert('Invalid format. Expected a JSON array.');
        }
      } catch {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    // Reset input so the same file can be imported again
    e.target.value = '';
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={handleExportJSON}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-primary/10 text-primary-light border border-primary/20 hover:bg-primary/20 transition-all cursor-pointer"
      >
        📤 Export JSON
      </button>
      <button
        onClick={handleExportCSV}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-success/10 text-success border border-success/20 hover:bg-success/20 transition-all cursor-pointer"
      >
        📤 Export CSV
      </button>
      <button
        onClick={() => fileInputRef.current?.click()}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-all cursor-pointer"
      >
        📥 Import JSON
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        className="hidden"
      />
    </div>
  );
}
