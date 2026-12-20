import styles from './ThemeToggle.module.css'

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button type="button" className={styles.button} onClick={toggleTheme}>
      {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
    </button>
  )
}