import { useCallback, useEffect, useMemo, useState } from 'react'
import ArticleCard from '../components/ArticleCard'
import Loader from '../components/Loader'
import Pagination from '../components/Pagination'
import SearchBar from '../components/SearchBar'
import useLocalStorage from '../hooks/useLocalStorage'
import { getArticles, searchArticles } from '../services/api'
import type { Article } from '../types/article'

const PER_PAGE = 12

export default function Home(){
  const [data, setData] = useState<{items:Article[]; total:number}>({items:[], total:0})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string|null>(null)
  const [page, setPage] = useState(1)
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useLocalStorage<number[]>('Articledex:favorites', [])

  const fetchList = useCallback(async (q:string, p:number)=>{
    setLoading(true); setError(null)
    try {
      if(q){
        const res = await searchArticles(q, PER_PAGE, (p-1)*PER_PAGE)
        setData({ items: res.products, total: res.total })
      } else {
        const res = await getArticles(PER_PAGE, (p-1)*PER_PAGE)
        setData({ items: res.products, total: res.total })
      }
    } catch (e:any) {
      setError(e?.message || 'Erreur de chargement')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(()=>{ fetchList(query, page) }, [fetchList, query, page])

  const items = useMemo(()=> data.items.map(g => ({ ...g, favorite: favorites.includes(g.id) })), [data.items, favorites])

  const toggleFav = useCallback((id:number)=>{
    setFavorites(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id])
  }, [setFavorites])

  return (
    <div>
      <h2>Catalogue</h2>
      <p className="small">Liste des Article (API DummyJSON)</p>

      <SearchBar onSearch={(q)=>{ setPage(1); setQuery(q) }}/>

      {loading && <Loader/>}
      {error && <p className="small" style={{color:'#f66'}}>{error}</p>}

      <div className="grid">
        {items.map(article => <ArticleCard key={article.id} article={article} onFavorite={toggleFav} />)}
      </div>

      <Pagination total={data.total} page={page} perPage={PER_PAGE} onPage={setPage}/>
    </div>
  )
}
