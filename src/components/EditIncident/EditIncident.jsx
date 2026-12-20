import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { fetchFromServer } from '../../apiFacade.js'
import styles from '../CreateIncident/CreateIncident.module.css'

export default function EditIncident() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [incident, setIncident] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const path = `/api/v1/incidents/${id}`

  useEffect(() => {
    fetchFromServer(path)
      .then(data => {
        setIncident({
          title: data.title,
          description: data.description ?? '',
          severity: data.severity,
          status: data.status,
        })
      })
      .catch(error => setError(error.message))
  }, [path])

  const handleChange = (evt) => {
    const { name, value } = evt.target
    setIncident({ ...incident, [name]: value })
  }

  const handleSubmit = (evt) => {
    evt.preventDefault()
    setError('')
    setSaving(true)

    fetchFromServer(path, { method: 'PUT', body: incident })
      .then(() => navigate(`/incidents/${id}`))
      .catch(error => {
        setError(error.message)
        setSaving(false)
      })
  }

  if (!incident) {
    return error
      ? <p role="alert">{error}</p>
      : <p role="status">Henter hændelse…</p>
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Redigér hændelse</h2>

      <label>
        Title
        <input name="title" value={incident.title} onChange={handleChange} required />
      </label>

      <label>
        Description
        <textarea name="description" value={incident.description} onChange={handleChange} />
      </label>

      <label>
        Severity
        <select name="severity" value={incident.severity} onChange={handleChange}>
          <option value="LOW">Lav</option>
          <option value="MEDIUM">Mellem</option>
          <option value="HIGH">Høj</option>
          <option value="CRITICAL">Kritisk</option>
        </select>
      </label>

      <label>
        Status
        <select name="status" value={incident.status} onChange={handleChange}>
          <option value="OPEN">Åben</option>
          <option value="INVESTIGATING">Undersøges</option>
          <option value="CONTAINED">Inddæmmet</option>
          <option value="RESOLVED">Løst</option>
        </select>
      </label>

      <button type="submit" disabled={saving}>
        {saving ? 'Gemmer…' : 'Gem ændringer'}
      </button>
      {error && <p role="alert">{error}</p>}
      <Link to={`/incidents/${id}`}>Annullér</Link>
    </form>
  )
}