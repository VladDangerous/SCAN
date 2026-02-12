import Header from '../Header/Header'
import type { ReactNode } from 'react'

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Header />
      <main>{children}</main>
      <footer style={{ padding: '16px', borderTop: '1px solid #ccc' }}>
        © 2026 SCAN
      </footer>
    </>
  )
}

export default Layout
