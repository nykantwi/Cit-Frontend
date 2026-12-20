import { Link, NavLink, Outlet, useParams, useNavigate } from 'react-router'
import { useState, useEffect } from 'react'
import { fetchFromServer, logout } from './apiFacade.js'
import styles from './App.module.css'
import ThemeToggle from './components/ThemeToggle/ThemeToggle.jsx'



export function IncidentList() {

  const [incidents, setIncidents] = useState([])
  const [message, setMessage] = useState('Henter hændelser…')

  useEffect(() => {
    fetchFromServer('/api/v1/incidents')
      .then(data => {
        setIncidents(data)
        setMessage(data.length === 0 ? 'Der er ingen hændelser endnu.' : '')
      })
      .catch(error => setMessage(error.message))
  }, [])

  const navigate = useNavigate()

  function handleLogout() {
  logout()
  navigate('/login')
  }

  return (
    <section>
      <h2>Hændelser</h2>
      <Link to="new">Opret hændelse</Link>
       <button type="button" onClick={handleLogout}>Log ud</button>
      {message && <p role="status">{message}</p>}
      <ul>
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

  fetchFromServer(`/api/v1/incidents/${id}`, { method: 'DELETE' })
    .then(() => navigate('/incidents'))
    .catch(error => setDeleteError(error.message))
}

  useEffect(() => {
    fetchFromServer(`/api/v1/incidents/${id}`)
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
    <article>
      <h2>{incident.title}</h2>
      <p>{incident.description}</p>
      <p>Status: {incident.status}</p>
      <p>Alvorlighed: {incident.severity}</p>
      <Link to={`/incidents/${id}/edit`}>Redigér</Link>
      <button type="button" onClick={handleDelete}>Slet</button>
      {deleteError && <p role="alert">{deleteError}</p>}
      <Link to="/incidents">Tilbage til oversigten</Link>
    </article>
  )
}

export default function App() {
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
        <h1>Cyber Incident Tracker</h1>
        <nav>
          <NavLink to="/">Forside</NavLink>
          <NavLink to="/incidents">Hændelser</NavLink>
          <NavLink to="/login">Log ind</NavLink>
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
