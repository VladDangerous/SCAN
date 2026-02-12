import { createContext, useState, useEffect, } from 'react'
import type { ReactNode } from 'react'

interface AuthContextProps {
  token: string | null
  login: (token: string, expire: string) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextProps>({
  token: null,
  login: () => {},
  logout: () => {}
})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    const storedToken = localStorage.getItem('accessToken')
    if (storedToken) setToken(storedToken)
  }, [])

  const loginHandler = (token: string, expire: string) => {
    setToken(token)
    localStorage.setItem('accessToken', token)
    localStorage.setItem('expire', expire)
  }

  const logoutHandler = () => {
    setToken(null)
    localStorage.removeItem('accessToken')
    localStorage.removeItem('expire')
  }

  return (
    <AuthContext.Provider value={{ token, login: loginHandler, logout: logoutHandler }}>
      {children}
    </AuthContext.Provider>
  )
}
