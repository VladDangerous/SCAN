import { useState } from 'react'

const WhyWeCarousel = () => {
  const cards = [
    {
      title: 'Большая база данных',
      text: 'Тысячи источников СМИ, данные за несколько лет'
    },
    {
      title: 'Быстрый поиск',
      text: 'Результаты аналитики за считанные секунды'
    },
    {
      title: 'Надёжная аналитика',
      text: 'Современные алгоритмы оценки рисков'
    },
    {
      title: 'Гибкие фильтры',
      text: 'Настройка поиска под любые задачи бизнеса'
    },
    {
      title: 'Актуальные данные',
      text: 'Публикации обновляются ежедневно'
    },
    {
      title: 'Удобный интерфейс',
      text: 'Простой и понятный сервис без лишнего'
    }
  ]

  const VISIBLE_CARDS = 3
  const [startIndex, setStartIndex] = useState(0)

  const prev = () => {
    setStartIndex((prev) =>
      prev === 0 ? cards.length - VISIBLE_CARDS : prev - 1
    )
  }

  const next = () => {
    setStartIndex((prev) =>
      prev + VISIBLE_CARDS >= cards.length ? 0 : prev + 1
    )
  }

  const visibleCards = cards.slice(
    startIndex,
    startIndex + VISIBLE_CARDS
  )

  return (
    <section style={{ marginTop: '48px' }}>
      <h2>Почему именно мы</h2>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginTop: '24px'
        }}
      >
        <button onClick={prev}>←</button>

        <div style={{ display: 'flex', gap: '16px' }}>
          {visibleCards.map((card, index) => (
            <div
              key={index}
              style={{
                border: '1px solid #ccc',
                padding: '20px',
                width: '260px',
                minHeight: '140px'
              }}
            >
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          ))}
        </div>

        <button onClick={next}>→</button>
      </div>
    </section>
  )
}

export default WhyWeCarousel
