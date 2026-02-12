import type { ScanDocument } from '../../../types/search'
import DocumentCard from './DocumentCard'

type Props = {
  documents: ScanDocument[]
}

const DocumentsList = ({ documents }: Props) => {
  if (!documents.length) {
    return <p>Нет документов</p>
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}
    >
      {documents.map((doc) => (
        <DocumentCard key={doc.id} doc={doc} />
      ))}
    </div>
  )
}

export default DocumentsList
