import { useTheme } from '../context/ThemeContext';
import './Header.css';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
          <span className="header-logo" aria-hidden="true">🔥</span>
          <h1 className="header-title">
            Habit<span className="header-title-accent">Tracker</span>
          </h1>
        </div>

        <div className="header-right">
          <span className="header-date">{today}</span>
          <button
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <span className="theme-btn-icon">
              {theme === 'dark' ? '☀️' : '🌙'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
