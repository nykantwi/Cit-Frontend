import { Navigate, Outlet } from 'react-router'
import { loggedIn } from '../../apiFacade.js'

export default function ProtectedIncidents() {
  return loggedIn() ? <Outlet /> : <Navigate to="/login" replace />
}