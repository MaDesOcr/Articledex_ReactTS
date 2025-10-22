import { Link } from 'react-router-dom'
import type { Article } from '../types/article'

export default function ArticleCard({ article, onFavorite }: { article: Article; onFavorite?: (id:number)=>void }){
  return (
    <article className="card">
      <img className="cover" src={article.thumbnail} alt={article.title}/>
      <h3>{article.title}</h3>
      <p className="small">{article.brand} • <span className="badge">{article.category}</span></p>
      <p className="small">⭐ {article.rating} • {article.price} €</p>
      <div className="row">
        <Link to={`/article/${article.id}`}><button>Détails</button></Link>
        {onFavorite && <button onClick={()=>onFavorite(article.id)}>{article.favorite ? '★ Favori' : '☆ Favori'}</button>}
      </div>
    </article>
  )
}
