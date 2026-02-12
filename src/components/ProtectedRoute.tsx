import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../store/AuthContext'
import type { ReactNode } from 'react'

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { token } = useContext(AuthContext)

  if (!token) return <Navigate to="/login" replace />
  return <>{children}</>
}
