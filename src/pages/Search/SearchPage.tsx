import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const validateInn = (inn: string): boolean => {
  if (!/^\d{10}$|^\d{12}$/.test(inn)) return false

  const digits = inn.split('').map(Number)

  const check = (coeffs: number[]) =>
    coeffs.reduce((sum, c, i) => sum + c * digits[i], 0) % 11 % 10

  if (digits.length === 10) {
    return check([2, 4, 10, 3, 5, 9, 4, 6, 8]) === digits[9]
  }

  if (digits.length === 12) {
    return (
      check([7, 2, 4, 10, 3, 5, 9, 4, 6, 8]) === digits[10] &&
      check([3, 7, 2, 4, 10, 3, 5, 9, 4, 6, 8]) === digits[11]
    )
  }

  return false
}

const SearchPage = () => {
  const navigate = useNavigate()

  const [inn, setInn] = useState('')
  const [limit, setLimit] = useState(10)
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [tonality, setTonality] = useState<'any' | 'positive' | 'negative'>(
    'any'
  )

  const [innError, setInnError] = useState('')
  const [dateError, setDateError] = useState('')

  const validateDates = (): boolean => {
    const from = new Date(dateFrom)
    const to = new Date(dateTo)
    const now = new Date()

    if (from > to) {
      setDateError('Дата начала не может быть позже даты конца')
      return false
    }

    if (from > now || to > now) {
      setDateError('Даты не могут быть в будущем')
      return false
    }

    setDateError('')
    return true
  }

  const isFormValid =
    validateInn(inn) &&
    limit >= 1 &&
    limit <= 1000 &&
    Boolean(dateFrom) &&
    Boolean(dateTo) &&
    !innError &&
    !dateError

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateDates()) return

    const payload = {
      issueDateInterval: {
        startDate: dateFrom,
        endDate: dateTo
      },
      searchContext: {
        targetSearchEntitiesContext: {
          targetSearchEntities: [
            {
              type: 'company',
              inn,
              sparkId: null,
              entityId: null,
              maxFullness: true,
              inBusinessNews: null
            }
          ],
          onlyMainRole: false,
          onlyWithRiskFactors: false,
          tonality
        }
      },
      limit,
      intervalType: 'month',
      histogramTypes: ['totalDocuments', 'riskFactors']
    }

    navigate('/results', { state: payload })
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Поиск публикаций</h1>

      <label>
        ИНН *
        <input
          type="text"
          value={inn}
          onChange={(e) => {
            const value = e.target.value
            setInn(value)
            setInnError(validateInn(value) ? '' : 'Некорректный ИНН')
          }}
        />
      </label>
      {innError && <p style={{ color: 'red' }}>{innError}</p>}

      <fieldset style={{ marginTop: '20px' }}>
        <legend>Параметры поиска</legend>

        <label>
          <input type="checkbox" />
          Признак максимальной полноты
        </label>
        <br />

        <label>
          <input type="checkbox" />
          Упоминания в бизнес-контексте
        </label>
        <br />

        <label>
          <input type="checkbox" />
          Главная роль в публикации
        </label>
        <br />

        <label>
          <input type="checkbox" />
          Публикации только с риск-факторами
        </label>
        <br />

        <label>
          <input type="checkbox" />
          Включать технические новости рынков
        </label>
        <br />

        <label>
          <input type="checkbox" />
          Включать анонсы и календари
        </label>
        <br />

        <label>
          <input type="checkbox" />
          Включать сводки новостей
        </label>
      </fieldset>

      <label>
        Тональность *
        <select
          value={tonality}
          onChange={(e) =>
            setTonality(e.target.value as 'any' | 'positive' | 'negative')
          }
        >
          <option value="any">Любая</option>
          <option value="positive">Позитивная</option>
          <option value="negative">Негативная</option>
        </select>
      </label>

      <label>
        Количество документов *
        <input
          type="number"
          min={1}
          max={1000}
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
        />
      </label>

      <label>
        Дата начала *
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
        />
      </label>

      <label>
        Дата конца *
        <input
          type="date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
        />
      </label>

      {dateError && <p style={{ color: 'red' }}>{dateError}</p>}

      <button type="submit" disabled={!isFormValid}>
        Поиск
      </button>
    </form>
  )
}

export default SearchPage
