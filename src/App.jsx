import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import Home from './pages/Home';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Home />
      </ToastProvider>
    </ThemeProvider>
  );
}
