import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginRequest } from '../../services/api'
import { AuthContext } from '../../store/AuthContext'

const LoginPage = () => {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const [loginValue, setLoginValue] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const isDisabled = !loginValue || !password || loading

  const submitHandler = async () => {
    if (isDisabled) return

    try {
      setLoading(true)
      setError('')

      const data = await loginRequest(loginValue, password)

      login(data.accessToken, data.expire)

      navigate('/search')
    } catch (e) {
      setError('Неверный логин или пароль')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h1>Авторизация</h1>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <button style={{ fontWeight: 'bold' }}>
          Войти
        </button>

        <button disabled style={{ opacity: 0.5 }}>
          Зарегистрироваться
        </button>
      </div>

      <input
        type="text"
        placeholder="Логин"
        value={loginValue}
        onChange={(e) => setLoginValue(e.target.value)}
        style={{ width: '100%', marginBottom: '12px', padding: '8px' }}
      />

      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: '100%', marginBottom: '12px', padding: '8px' }}
      />

      {error && (
        <p style={{ color: 'red', marginBottom: '12px' }}>
          {error}
        </p>
      )}

      <button
        disabled={isDisabled}
        onClick={submitHandler}
        style={{
          width: '100%',
          padding: '10px',
          cursor: isDisabled ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? 'Входим...' : 'Войти'}
      </button>

      <p style={{ marginTop: '12px' }}>
        <a href="#" onClick={(e) => e.preventDefault()}>
          Восстановить пароль
        </a>
      </p>

      <div style={{ marginTop: '24px' }}>
        <p>Войти через:</p>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button disabled>Google</button>
          <button disabled>Facebook</button>
          <button disabled>Яндекс</button>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
