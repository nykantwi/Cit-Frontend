import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes } from 'react-router'
import App, { IncidentList, IncidentDetails } from './App.jsx'
import './index.css'
import styles from './App.module.css'
import LogIn from './components/LogIn/LogIn.jsx'
import { login, register } from './apiFacade.js'
import CreateIncident from './components/CreateIncident/CreateIncident.jsx'
import EditIncident from './components/EditIncident/EditIncident.jsx'
import ProtectedIncidents from './components/ProtectedIncidents/ProtectedIncidents.jsx'
import Register from './components/Register/Register.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={
            <section className={styles.homeIntro}>
              <h2>Få overblik over sikkerhedshændelser</h2>
              <p>Registrer hændelser i din virksomhed, og følg deres status.</p>
              <div className={styles.homeActions}>
                <Link to="/incidents/new" className={styles.createCase}>Create A Case</Link>
                <Link to="/incidents" className={styles.createCase}>Manage Cases</Link>
              </div>
            </section>
          } />
          <Route path="login" element={<LogIn login={login} />} />

          <Route path="register" element={<Register register={register} />} />
          <Route path="incidents" element={<ProtectedIncidents />}>
            <Route index element={<IncidentList />} />
             <Route path="new" element={<CreateIncident />} />
             <Route path=":id/edit" element={<EditIncident />} />
            <Route path=":id" element={<IncidentDetails />} />
          </Route>

          <Route path="*" element={<p>Siden blev ikke fundet.</p>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)