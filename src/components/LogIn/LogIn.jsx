import { useState } from 'react'
import styles from './LogIn.module.css'
import { useNavigate } from 'react-router'

function LogIn({login}) {
  const init = { email: '', password: '' }
  const [loginCredentials, setLoginCredentials] = useState(init)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
  const { name, value } = e.target
  setLoginCredentials({ ...loginCredentials, [name]: value })
}

  const performLogin = (evt) => {
    evt.preventDefault()
    login(loginCredentials)
    .then(() => navigate('/incidents'))
    .catch(error => setMessage(error.message))
  }

  return (
    <form className={styles.form} onSubmit={performLogin}>
      <h2>Log ind</h2>

      <label htmlFor="email">E-mail</label>
      <input
        id="email"
        name="email"
        type="email"
        value={loginCredentials.email}
        onChange={handleChange}
        required
      />

      <label htmlFor="password">Adgangskode</label>
      <input
        id="password"
        name="password"
        type="password"
        value={loginCredentials.password}
        onChange={handleChange}
        required
      />

      <button type="submit">Log ind</button>
      {message && <p role="alert">{message}</p>}
    </form>


  )
}

export default LogIn