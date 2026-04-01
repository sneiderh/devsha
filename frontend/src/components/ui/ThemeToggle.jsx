import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`relative w-12 h-6 rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${className}`}
      style={{
        background: isDark
          ? 'rgba(255,0,110,0.15)'
          : 'rgba(204,0,87,0.12)',
        borderColor: 'var(--accent-red)',
        boxShadow: isDark ? '0 0 8px rgba(255,0,110,0.4)' : 'none',
      }}
    >
      {/* Track fill */}
      <span
        className="absolute inset-0 rounded-full transition-all duration-300"
        style={{
          background: isDark
            ? 'linear-gradient(90deg, rgba(255,0,110,0.2), rgba(139,0,255,0.2))'
            : 'linear-gradient(90deg, rgba(204,0,87,0.1), rgba(102,0,204,0.1))',
        }}
      />
      {/* Thumb */}
      <span
        className="absolute top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs transition-all duration-300"
        style={{
          left: isDark ? '2px' : 'calc(100% - 22px)',
          background: 'var(--accent-red)',
          boxShadow: isDark
            ? '0 0 6px rgba(255,0,110,0.8)'
            : '0 0 6px rgba(204,0,87,0.6)',
        }}
      >
        {isDark ? '🌙' : '☀️'}
      </span>
    </button>
  )
}
