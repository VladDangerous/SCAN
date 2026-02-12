// ---------- histograms ----------

export interface HistogramPoint {
  date: string
  value: number
  }
  
  export interface HistogramItem {
  histogramType: 'totalDocuments' | 'riskFactors'
  data: HistogramPoint[]
  }
  
  export interface HistogramResponse {
  data: HistogramItem[]
  }
  
  // ---------- objectsearch ----------
  
  export interface SearchResultItem {
  encodedId: string
  influence: number
  similarCount: number
  }
  
  export interface ObjectSearchResponse {
  items: SearchResultItem[]
  }
  
  // ---------- documents ----------
  
  // Источник публикации
  export interface DocumentSource {
  name: string
  }
  
  // Coverage (охват)
  export interface DocumentCoverage {
  value: number
  state: string
  }
  
  // Атрибуты документа
  export interface DocumentAttributes {
  wordCount: number
  
  // --- теги ---
  isTechNews: boolean
  isAnnouncement: boolean
  isDigest: boolean
  
  // --- доп. данные из API ---
  influence?: number
  coverage?: DocumentCoverage
  }
  
  // Контент документа (HTML markup)
  export interface DocumentContent {
  markup: string
  }
  
  // Заголовок
  export interface DocumentTitle {
  text: string
  }
  
  // Основная модель документа
  export interface ScanDocument {
  id: string
  issueDate: string
  url: string
  
  source: DocumentSource
  title: DocumentTitle
  
  attributes: DocumentAttributes
  
  // 🔥 HTML-контент статьи (текст + картинки)
  content?: DocumentContent
  }
  
  // Ответ documents API
  export interface DocumentsResponseItem {
  ok?: ScanDocument
  fail?: {
  errorCode: string
  errorMessage: string
  }
  }
  