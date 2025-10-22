import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getArticle, updateArticle } from '../services/api'
import type { Article } from '../types/article'
import Loader from '../components/Loader'

export default function EditGame(){
  const { id } = useParams()
  const articleId = Number(id)
  const nav = useNavigate()
  const [form, setForm] = useState<Partial<Article>|null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string|null>(null)

  useEffect(()=>{
    getArticle(articleId).then(g=>setForm(g)).catch(e=>setError(e?.message||'Erreur')).finally(()=>setLoading(false))
  }, [articleId])

  const update = (key: keyof Article, value: any) => setForm(f => f ? ({ ...f, [key]: value }) : f)

  const submit = useCallback(async (e:React.FormEvent)=>{
    e.preventDefault()
    if(!form) return
    setLoading(true); setError(null)
    try {
      const updated = await updateArticle(articleId, form)
      alert('Jeu modifié (simulation)')
      nav(`/game/${updated.id}`)
    } catch(e:any){
      setError(e?.message || 'Erreur API')
    } finally { setLoading(false) }
  }, [form, articleId, nav])

  if(loading) return <Loader/>
  if(error) return <p className="small" style={{color:'#f66'}}>{error}</p>
  if(!form) return <p>Aucun jeu</p>

  return (
    <div>
      <h2>Modifier un Article</h2>
      <form onSubmit={submit} className="card">
        <div className="row">
          <input placeholder="Titre" value={form.title||''} onChange={e=>update('title', e.target.value)} required/>
          <input placeholder="Éditeur (brand)" value={form.brand||''} onChange={e=>update('brand', e.target.value)}/>
        </div>
        <div className="row">
          <input placeholder="Catégorie" value={form.category||''} onChange={e=>update('category', e.target.value)}/>
          <input placeholder="Prix (€)" type="number" value={form.price||0} onChange={e=>update('price', Number(e.target.value))}/>
          <input placeholder="Note (0–5)" type="number" step="0.1" value={form.rating||0} onChange={e=>update('rating', Number(e.target.value))}/>
          <input placeholder="Stock" type="number" value={form.stock||0} onChange={e=>update('stock', Number(e.target.value))}/>
        </div>
        <input placeholder="URL de l'image" value={form.thumbnail||''} onChange={e=>update('thumbnail', e.target.value)}/>
        <textarea placeholder="Description" value={form.description||''} onChange={e=>update('description', e.target.value)} />
        <div className="row">
          <button type="submit">Enregistrer</button>
        </div>
      </form>
    </div>
  )
}
