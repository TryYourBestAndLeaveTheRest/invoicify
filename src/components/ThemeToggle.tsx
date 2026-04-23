import { useTheme } from '../context/ThemeContext'

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)] text-lg text-[var(--text-primary)] transition hover:scale-105 hover:bg-[var(--surface-hover)]"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      title="Toggle theme"
    >
      {theme === 'light' ? 'DM' : 'LM'}
    </button>
  )
}
