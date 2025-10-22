import { useCallback, useEffect, useRef, useState } from 'react'

export default function SearchBar({ onSearch }:{ onSearch: (q:string)=>void }){
  const [q, setQ] = useState('')
  const ref = useRef<HTMLInputElement>(null)

  useEffect(()=>{ ref.current?.focus() }, [])

  const submit = useCallback((e:React.FormEvent)=>{
    e.preventDefault()
    onSearch(q.trim())
  }, [q, onSearch])

  return (
    <form onSubmit={submit} className="row">
      <input ref={ref} value={q} onChange={e=>setQ(e.target.value)} placeholder="Rechercher un jeu…"/>
      <button type="submit">Rechercher</button>
      {!!q && <button type="button" onClick={()=>{ setQ(''); onSearch('') }}>Effacer</button>}
    </form>
  )
}
