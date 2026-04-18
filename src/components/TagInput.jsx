import { useState } from 'react';

export default function TagInput({ tags = [], onChange }) {
  const [input, setInput] = useState('');

  const addTag = () => {
    const tag = input.trim().toLowerCase();
    if (tag && !tags.includes(tag)) {
      onChange([...tags, tag]);
    }
    setInput('');
  };

  const removeTag = (tagToRemove) => {
    onChange(tags.filter((t) => t !== tagToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    } else if (e.key === 'Backspace' && !input && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-text-muted">Tags</label>
      <div className="flex flex-wrap gap-1.5 p-2 rounded-lg border border-white/10 bg-white/5 glass-input min-h-[42px]">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-accent/20 text-accent"
          >
            🏷️ {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="hover:text-danger transition-colors cursor-pointer text-xs ml-0.5"
            >
              ✕
            </button>
          </span>
        ))}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addTag}
          placeholder={tags.length === 0 ? 'Type & press Enter...' : ''}
          className="flex-1 min-w-[100px] bg-transparent outline-none text-sm text-text placeholder:text-text-muted/50"
        />
      </div>
    </div>
  );
}
