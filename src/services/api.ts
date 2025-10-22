import type { Article, Paged } from '../types/article'

const BASE = 'https://dummyjson.com'

async function http<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init)
  if(!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json() as Promise<T>
}

export function getArticles(limit=20, skip=0){
  return http<Paged<Article>>(`${BASE}/products?limit=${limit}&skip=${skip}`)
}

export function searchArticles(q: string, limit=20, skip=0){
  return http<Paged<Article>>(`${BASE}/products/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`)
}

export function getArticle(id: number){
  return http<Article>(`${BASE}/products/${id}`)
}

export function addArticle(payload: Partial<Article>){
  return http<Article>(`${BASE}/products/add`, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify(payload)
  })
}

export function updateArticle(id: number, payload: Partial<Article>){
  return http<Article>(`${BASE}/products/${id}`, {
    method:'PUT',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify(payload)
  })
}

export function deleteArticle(id: number){
  return http<{ id:number, isDeleted: boolean }>(`${BASE}/products/${id}`, { method:'DELETE' })
}
