import type { HistogramResponse } from '../types/search'

const BASE_URL = 'https://gateway.scan-interfax.ru/api/v1'

const getHeaders = () => {
  const token = localStorage.getItem('accessToken')

  return {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  }
}

const request = async <T>(url: string, options: RequestInit): Promise<T> => {
  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      ...getHeaders(),
      ...options.headers
    }
  })

  if (!response.ok) {
    throw new Error('API error')
  }

  return response.json()
}

// ---------- AUTH ----------

export const loginRequest = (login: string, password: string) => {
  return request<{ accessToken: string; expire: string }>('/account/login', {
    method: 'POST',
    body: JSON.stringify({ login, password })
  })
}

// ---------- ACCOUNT ----------

export const getAccountInfo = () => {
  return request<{
    eventFiltersInfo: {
      usedCompanyCount: number
      companyLimit: number
    }
  }>('/account/info', {
    method: 'GET'
  })
}

// ---------- SEARCH ----------

export const getHistograms = (body: unknown) => {
  return request<HistogramResponse>('/objectsearch/histograms', {
    method: 'POST',
    body: JSON.stringify(body)
  })
}

export const searchObjects = (body: unknown) => {
  return request<any>('/objectsearch', {
    method: 'POST',
    body: JSON.stringify(body)
  })
}

export const getDocuments = (ids: string[]) => {
  return request<any>('/documents', {
    method: 'POST',
    body: JSON.stringify({ ids })
  })
}
