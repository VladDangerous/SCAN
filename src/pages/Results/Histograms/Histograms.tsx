import type { HistogramResponse } from '../../../types/search'

type Props = {
  data: HistogramResponse
}

const Histograms = ({ data }: Props) => {
  const total = data.data.find(
    (item) => item.histogramType === 'totalDocuments'
  )

  const risks = data.data.find(
    (item) => item.histogramType === 'riskFactors'
  )

  if (!total || !risks) {
    return <p>Нет данных для сводки</p>
  }

  return (
    <div>
      <h3>Общая сводка</h3>
      <p>
        Найдено{' '}
        <b>
          {total.data.reduce((sum, item) => sum + item.value, 0)}
        </b>{' '}
        вариантов
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `150px repeat(${total.data.length}, 1fr)`,
          gap: '8px',
          borderTop: '1px solid #ccc',
          borderLeft: '1px solid #ccc'
        }}
      >
        <div style={{ fontWeight: 'bold', padding: '8px' }}>Период</div>
        {total.data.map((item) => (
          <div key={item.date} style={{ padding: '8px', fontWeight: 'bold' }}>
            {new Date(item.date).toLocaleDateString()}
          </div>
        ))}

        <div style={{ padding: '8px' }}>Всего</div>
        {total.data.map((item) => (
          <div key={item.date + '-total'} style={{ padding: '8px' }}>
            {item.value}
          </div>
        ))}

        <div style={{ padding: '8px' }}>Риски</div>
        {risks.data.map((item) => (
          <div key={item.date + '-risk'} style={{ padding: '8px' }}>
            {item.value}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Histograms
