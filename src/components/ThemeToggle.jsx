import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full border border-white/10 transition-all duration-300 cursor-pointer overflow-hidden"
      style={{
        background: theme === 'dark'
          ? 'linear-gradient(135deg, #1e1b4b, #312e81)'
          : 'linear-gradient(135deg, #93c5fd, #60a5fa)',
      }}
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <div
        className="absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-sm transition-all duration-300"
        style={{
          left: theme === 'dark' ? '2px' : '30px',
          background: theme === 'dark'
            ? 'linear-gradient(135deg, #818cf8, #6366f1)'
            : 'linear-gradient(135deg, #fbbf24, #f59e0b)',
        }}
      >
        {theme === 'dark' ? '🌙' : '☀️'}
      </div>
    </button>
  );
}
