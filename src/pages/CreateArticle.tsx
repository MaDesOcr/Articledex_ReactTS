import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addArticle } from '../services/api'
import type { Article } from '../types/article'

const initial: Partial<Article> = {
  title: '',
  brand: '',
  category: '',
  price: 0,
  rating: 0,
  stock: 0,
  thumbnail: '',
  description: ''
}

export default function CreateGame(){
  const nav = useNavigate()
  const [form, setForm] = useState<Partial<Article>>(initial)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string|null>(null)

  const update = (key: keyof Article, value: any) => setForm(f => ({ ...f, [key]: value }))

  const submit = useCallback(async (e:React.FormEvent)=>{
    e.preventDefault()
    setLoading(true); setError(null)
    try {
      const created = await addArticle(form)
      alert('Article ajouté (simulation) avec id '+created.id)
      nav(`/article/${created.id}`)
    } catch(e:any){
      setError(e?.message || 'Erreur API')
    } finally { setLoading(false) }
  }, [form, nav])

  return (
    <div>
      <h2>Ajouter un Article</h2>
      <form onSubmit={submit} className="card">
        {error && <p className="small" style={{color:'#f66'}}>{error}</p>}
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
          <button type="submit" disabled={loading}>{loading ? 'Envoi…' : 'Créer'}</button>
        </div>
      </form>
    </div>
  )
}
