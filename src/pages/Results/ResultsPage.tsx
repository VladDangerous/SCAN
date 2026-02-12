import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  getHistograms,
  searchObjects,
  getDocuments
} from '../../services/api'
import type {
  HistogramResponse,
  ObjectSearchResponse,
  ScanDocument
} from '../../types/search'
import Histograms from './Histograms/Histograms'

const DOCUMENTS_STEP = 10

const ResultsPage = () => {
  const { state } = useLocation() as {
    state: {
      limit: number
    }
  }

  const [loading, setLoading] = useState(true)
  const [histograms, setHistograms] = useState<HistogramResponse | null>(null)

  const [allIds, setAllIds] = useState<string[]>([])
  const [documents, setDocuments] = useState<ScanDocument[]>([])
  const [loadedCount, setLoadedCount] = useState(0)

  useEffect(() => {
    if (!state) return

    const loadData = async () => {
      try {
        const histogramResponse: HistogramResponse =
          await getHistograms(state)
        setHistograms(histogramResponse)

        const searchResponse: ObjectSearchResponse =
          await searchObjects(state)

        const ids = searchResponse.items
          .slice(0, state.limit)
          .map((item) => item.encodedId)

        setAllIds(ids)

        const firstIds = ids.slice(0, DOCUMENTS_STEP)
        const docsResponse = await getDocuments(firstIds)

        const docs = docsResponse
          .map((item: any) => item.ok)
          .filter(Boolean)
          console.log(docs)


        setDocuments(docs)
        setLoadedCount(firstIds.length)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [state])

  const loadMore = async () => {
    const nextIds = allIds.slice(
      loadedCount,
      loadedCount + DOCUMENTS_STEP
    )

    const response = await getDocuments(nextIds)

    const newDocs = response
      .map((item: any) => item.ok)
      .filter(Boolean)

    setDocuments((prev) => [...prev, ...newDocs])
    setLoadedCount((prev) => prev + nextIds.length)
  }

  if (loading) return <p>Загрузка...</p>

  return (
    <div>
      <h1>Результаты поиска</h1>

      <section>
        <h2>Общая сводка</h2>
        {histograms ? (
          <Histograms data={histograms} />
        ) : (
          <p>Нет данных для гистограмм</p>
        )}
      </section>

      <section>
        <h2>Публикации</h2>

        {documents.map((doc) => (
          <div
            key={doc.id}
            style={{
              border: '1px solid #ccc',
              padding: '12px',
              marginBottom: '12px'
            }}
          >
            <div>{new Date(doc.issueDate).toLocaleDateString()}</div>
            <div>{doc.source.name}</div>

            <a href={doc.url} target="_blank" rel="noreferrer">
              <h3>{doc.title.text}</h3>
            </a>

            <div>Слов: {doc.attributes.wordCount}</div>
          </div>
        ))}

        {loadedCount < allIds.length && (
          <button onClick={loadMore}>Показать ещё</button>
        )}
      </section>
    </div>
  )
}

export default ResultsPage
