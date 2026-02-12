import { useContext } from 'react'
import TariffCard from './TariffCard'
import { AuthContext } from '../../../store/AuthContext'

type TariffName = 'beginner' | 'pro' | 'business'

const TariffsSection = () => {
  const { token } = useContext(AuthContext)

  const currentTariff: TariffName | null = token ? 'beginner' : null

  return (
    <section style={{ marginTop: '64px' }}>
      <h2>Наши тарифы</h2>

      <div style={{ display: 'flex', gap: '24px', marginTop: '32px' }}>

        <TariffCard
          title="Beginner"
          description="Для небольшого исследования"
          price={799}
          oldPrice={1200}
          installmentText="или 150 ₽/мес. при рассрочке на 24 мес."
          features={[
            'Безлимитная история запросов',
            'Безопасная сделка',
            'Поддержка 24/7'
          ]}
          isCurrent={currentTariff === 'beginner'}
          color="#4caf50"
        />

        <TariffCard
          title="Pro"
          description="Для активной работы"
          price={1299}
          oldPrice={2600}
          installmentText="или 279 ₽/мес. при рассрочке на 24 мес."
          features={[
            'Все опции Beginner',
            'Экспорт отчетов',
            'Приоритетная поддержка'
          ]}
          isCurrent={false} 
          color="#2196f3"
        />

        <TariffCard
          title="Business"
          description="Для корпоративных клиентов"
          price={2379}
          oldPrice={3700}
          installmentText="или 525 ₽/мес. при рассрочке на 24 мес."
          features={[
            'Все опции Pro',
            'API доступ',
            'Персональный менеджер'
          ]}
          isCurrent={false} 
          color="#ff9800"
        />
      </div>
    </section>
  )
}

export default TariffsSection
