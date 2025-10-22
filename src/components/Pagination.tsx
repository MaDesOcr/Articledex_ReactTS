export default function Pagination({ total, page, perPage, onPage }:{ total:number; page:number; perPage:number; onPage:(p:number)=>void }){
  const pages = Math.ceil(total / perPage)
  if(pages <= 1) return null
  const items = []
  for(let p=1; p<=pages; p++){
    items.push(<button key={p} onClick={()=>onPage(p)} disabled={p===page}>{p}</button>)
  }
  return <div className="row">{items}</div>
}
