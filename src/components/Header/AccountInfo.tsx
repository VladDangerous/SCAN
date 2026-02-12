import { useEffect, useState } from 'react'
import { getAccountInfo } from '../../services/api'

type AccountLimits = {
  usedCompanyCount: number
  companyLimit: number
}

const AccountInfo = () => {
  const [loading, setLoading] = useState(true)
  const [limits, setLimits] = useState<AccountLimits | null>(null)

  useEffect(() => {
    getAccountInfo()
      .then((res) => {
        setLimits(res.eventFiltersInfo)
      })
      .catch(() => {
        setLimits(null)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div>
        <div>Использовано компаний</div>
        <div>Загрузка...</div>
      </div>
    )
  }

  if (!limits) return null

  return (
    <div>
      <div>
        Использовано компаний
        <div>
          <strong>{limits.usedCompanyCount}</strong>
        </div>
      </div>

      <div>
        Лимит по компаниям
        <div>
          <strong>{limits.companyLimit}</strong>
        </div>
      </div>
    </div>
  )
}

export default AccountInfo
