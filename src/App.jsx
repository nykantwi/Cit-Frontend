import { Link, NavLink, Outlet, useLocation, useParams, useNavigate } from 'react-router'
import { useState, useEffect } from 'react'
import { fetchFromServer, loggedIn, logout } from './apiFacade.js'
import styles from './App.module.css'
import ThemeToggle from './components/ThemeToggle/ThemeToggle.jsx'



export function IncidentList() {

  const [incidents, setIncidents] = useState([])
  const [message, setMessage] = useState('Henter hændelser…')

  useEffect(() => {
    fetchFromServer('/incidents')
      .then(data => {
        setIncidents(data)
        setMessage(data.length === 0 ? 'Der er ingen hændelser endnu.' : '')
      })
      .catch(error => setMessage(error.message))
  }, [])

  return (
    <section>
      <h2>Cases</h2>
      <Link to="new">Create A Case</Link>
      {message && <p role="status">{message}</p>}
      <ul className={styles.incidentList}>
        {incidents.map(incident => (
          <li key={incident.id}>
            <Link to={String(incident.id)}>{incident.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function IncidentDetails() {
  const { id } = useParams()
  const [result, setResult] = useState(null)

  const navigate = useNavigate()
  const [deleteError, setDeleteError] = useState('')

  const handleDelete = () => {
  if (!window.confirm('Vil du slette denne hændelse?')) return

  setDeleteError('')

  fetchFromServer(`/incidents/${id}`, { method: 'DELETE' })
    .then(() => navigate('/incidents'))
    .catch(error => setDeleteError(error.message))
}

  useEffect(() => {
    fetchFromServer(`/incidents/${id}`)
      .then(data => setResult({ id, incident: data }))
      .catch(error => setResult({ id, error: error.message }))
  }, [id])

  if (result?.id !== id) {
    return <p>Henter hændelse…</p>
  }

  if (result.error) {
    return <p role="alert">{result.error}</p>
  }

  const { incident } = result

  return (
    <>
      <article className={styles.incidentDetail}>
        <h2>{incident.title}</h2>
        <p>{incident.description}</p>
        <p>Status: {incident.status}</p>
        <p>Severity: {incident.severity}</p>
        <p>Reported by: {incident.reportedByEmail ?? incident.reportedByName ?? `#${incident.reportedById}`}</p>
      </article>

      <div className={styles.detailActions}>
        <Link to={`/incidents/${id}/edit`}>Redigér</Link>
        <button type="button" onClick={handleDelete}>Slet</button>
        <Link to="/incidents">Tilbage til oversigten</Link>
      </div>
      {deleteError && <p role="alert">{deleteError}</p>}
    </>
  )
}

export default function App() {
  const navigate = useNavigate()

  // Login og logout skifter rute, så menuen læser tokenet igen efter navigation.
  useLocation()
  const isLoggedIn = loggedIn()

  function handleLogout() {
    logout()
    navigate('/login')
  }

const [theme, setTheme] = useState('light')

const toggleTheme = () => {
  setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
}

useEffect(() => {
  document.body.className = theme
}, [theme])

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerStart}>
          <h1>Cyber Incident Tracker</h1>
          <NavLink to="/">Forside</NavLink>
        </div>
        <nav>
          <NavLink to="/incidents">Cases</NavLink>
          {isLoggedIn ? (
            <button type="button" className={styles.navButton} onClick={handleLogout}>Log ud</button>
          ) : (
            <NavLink to="/login">Log ind</NavLink>
          )}
          <NavLink to="/register">Opret bruger</NavLink>
        </nav>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  )
}
