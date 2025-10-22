import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Loader from '../components/Loader'
import useLocalStorage from '../hooks/useLocalStorage'
import { getArticle, deleteArticle } from '../services/api'
import type { Article } from '../types/article'

export default function ArticleDetail(){
  const { id } = useParams()
  const navigate = useNavigate()
  const articleId = Number(id)
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string|null>(null)
  const [favorites, setFavorites] = useLocalStorage<number[]>('articledex:favorites', [])

  useEffect(()=>{
    let mounted = true
    setLoading(true); setError(null)
    getArticle(articleId).then(setArticle).catch(e=>setError(e?.message||'Erreur')).finally(()=> mounted && setLoading(false))
    return ()=>{ mounted = false }
  }, [articleId])

  const isFav = favorites.includes(articleId)
  const toggleFav = ()=> setFavorites(prev => isFav ? prev.filter(x=>x!==articleId) : [...prev, articleId])

  const doDelete = async () => {
    if(!confirm('Supprimer cet Article ? (simulation)')) return
    try{
      await deleteArticle(articleId)
      alert('Article supprimé (simulation).')
      navigate('/')
    } catch(e:any){
      alert('Erreur: ' + (e?.message || 'inconnue'))
    }
  }

  if(loading) return <Loader/>
  if(error) return <p className="small" style={{color:'#f66'}}>{error}</p>
  if(!article) return <p>Aucun article</p>

  return (
    <div>
      <Link to="/"><button>← Retour</button></Link>
      <div className="card" style={{marginTop:12}}>
        <div className="row">
          <img className="cover" src={article.thumbnail} alt={article.title} />
          <div>
            <h2>{article.title}</h2>
            <p className="small">{article.brand} • <span className="badge">{article.category}</span></p>
            <p className="small">⭐ {article.rating} • {article.price} € • Stock {article.stock}</p>
            <p>{article.description}</p>
            <div className="row">
              <button onClick={toggleFav}>{isFav ? '★ Favori' : '☆ Favori'}</button>
              <Link to={`/edit/${article.id}`}><button>Modifier</button></Link>
              <button onClick={doDelete} style={{background:'#e44'}}>Supprimer</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
