import { useState } from 'react'
import { useNavigate } from 'react-router'
import styles from '../LogIn/LogIn.module.css'

export default function Register({ register }) {
  const [credentials, setCredentials] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleChange = (evt) => {
    const { name, value } = evt.target
    setCredentials({ ...credentials, [name]: value })
  }

  const handleSubmit = (evt) => {
    evt.preventDefault()
    setMessage('')

    register(credentials)
      .then(() => navigate('/login'))
      .catch(error => setMessage(error.message))
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Opret bruger</h2>

      <label htmlFor="name">Navn</label>
      <input id="name" name="name" value={credentials.name} onChange={handleChange} required />

      <label htmlFor="email">E-mail</label>
      <input id="email" name="email" type="email" value={credentials.email} onChange={handleChange} required />

      <label htmlFor="password">Adgangskode</label>
      <input id="password" name="password" type="password" value={credentials.password} onChange={handleChange} required />

      <button type="submit">Opret bruger</button>
      {message && <p role="alert">{message}</p>}
    </form>
  )
}