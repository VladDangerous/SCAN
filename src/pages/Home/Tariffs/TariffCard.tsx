type TariffCardProps = {
    title: string
    description: string
    price: number
    oldPrice: number
    installmentText: string
    features: string[]
    isCurrent?: boolean
    color?: string
  }
  
  const TariffCard = ({
    title,
    description,
    price,
    oldPrice,
    installmentText,
    features,
    isCurrent = false,
    color = '#f5f5f5'
  }: TariffCardProps) => {
    return (
      <div
        style={{
          border: isCurrent ? `2px solid ${color}` : '1px solid #ccc',
          padding: '24px',
          width: '300px',
          position: 'relative',
          backgroundColor: isCurrent ? `${color}20` : '#fff'
        }}
      >
        {isCurrent && (
          <div
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              backgroundColor: color,
              color: '#fff',
              padding: '4px 8px',
              fontSize: '12px'
            }}
          >
            Текущий тариф
          </div>
        )}
  
        <h3>{title}</h3>
        <p>{description}</p>
  
        <div style={{ margin: '16px 0' }}>
          <span style={{ fontSize: '28px', fontWeight: 'bold' }}>
            {price} ₽
          </span>{' '}
          <span style={{ textDecoration: 'line-through', color: '#999' }}>
            {oldPrice} ₽
          </span>
        </div>
  
        <p style={{ fontSize: '14px', color: '#555' }}>
          {installmentText}
        </p>
  
        <div style={{ marginTop: '16px' }}>
          <strong>В тариф входит:</strong>
          <ul>
            {features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
  
        <button style={{ marginTop: '16px', width: '100%' }}>
          {isCurrent ? 'Перейти в личный кабинет' : 'Подробнее'}
        </button>
      </div>
    )
  }
  
  export default TariffCard
  