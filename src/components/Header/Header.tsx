import { Link, useNavigate } from 'react-router-dom'
import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../store/AuthContext'
import { getAccountInfo } from '../../services/api'

type Limits = {
  usedCompanyCount: number
  companyLimit: number
}

const Header = () => {
  const { token, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const [limits, setLimits] = useState<Limits | null>(null)
  const [limitsLoading, setLimitsLoading] = useState(false)

  useEffect(() => {
    if (!token) {
      setLimits(null)
      setLimitsLoading(false)
      return
    }

    setLimitsLoading(true)

    getAccountInfo()
      .then((res) => {
        setLimits(res.eventFiltersInfo)
      })
      .catch(() => {
        setLimits(null)
      })
      .finally(() => {
        setLimitsLoading(false)
      })
  }, [token])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header style={{ padding: '16px', borderBottom: '1px solid #ccc' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          width: '100%'
        }}
      >

        <div>
          <strong>SCAN</strong>
        </div>

        <nav style={{ display: 'flex', gap: '16px' }}>
          <Link to="/">Главная</Link>
          <a href="#">Тарифы</a>
          <a href="#">FAQ</a>
        </nav>

        <div
          style={{
            marginLeft: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
        >
          {token && (
            <div style={{ fontSize: '14px', textAlign: 'right' }}>
              {limitsLoading ? (
                <>
                  <div>Использовано компаний</div>
                  <div>Загрузка...</div>
                </>
              ) : limits ? (
                <>
                  <div>
                    Использовано компаний:{' '}
                    <b>{limits.usedCompanyCount}</b>
                  </div>
                  <div>
                    Лимит по компаниям:{' '}
                    <b>{limits.companyLimit}</b>
                  </div>
                </>
              ) : null}
            </div>
          )}

          {!token ? (
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="#">Зарегистрироваться</a>
              <Link to="/login">
                <button>Войти</button>
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span>👤 Пользователь</span>
              <button onClick={handleLogout}>Выйти</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
