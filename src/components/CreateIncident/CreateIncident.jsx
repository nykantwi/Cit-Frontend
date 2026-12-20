import { useState } from 'react'
import { useNavigate } from 'react-router'
import { fetchFromServer } from '../../apiFacade.js'
import styles from './CreateIncident.module.css'

export default function CreateIncident() {
  const navigate = useNavigate()
  const [incident, setIncident] = useState({
    title: '',
    description: '',
    severity: 'LOW',
    reportedEmail: '',
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleChange = (evt) => {
    const { name, value } = evt.target
    setIncident({ ...incident, [name]: value })
  }

  const handleSubmit = (evt) => {
    evt.preventDefault()
    setError('')
    setSaving(true)

    fetchFromServer('/api/v1/incidents', {
      method: 'POST',
      body: incident,
    })
      .then(() => navigate('/incidents'))
      .catch(error => {
        setError(error.message)
        setSaving(false)
      })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Opret hændelse</h2>

      <label>
        Title
        <input name="title" value={incident.title} onChange={handleChange} required />
      </label>

      <label>
        Description
        <textarea name="description" value={incident.description} onChange={handleChange} required />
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
        Reported Email
        <input name="reportedEmail" type="email" value={incident.reportedEmail} onChange={handleChange} required />
      </label>

      <button type="submit" disabled={saving}>
        Submit
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}