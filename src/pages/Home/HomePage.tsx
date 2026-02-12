import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../store/AuthContext'
import WhyWeCarousel from '../Home/WhyWeCarousel/WhyWeCarousel'
import TariffsSection from './Tariffs/TariffsSection'


const HomePage = () => {
  const { token } = useContext(AuthContext)
  const navigate = useNavigate()

  return (
    <div>
      <h1>Сервис проверки контрагентов «СКАН»</h1>

      <p>
        Сервис помогает бизнесу и ИП проверять добросовестность подрядчиков
        на основе публикаций в СМИ.
      </p>

      {token && (
        <button onClick={() => navigate('/search')}>
          Запросить данные
        </button>
      )}

      <WhyWeCarousel />
      <TariffsSection />

    </div>
  )
}

export default HomePage
