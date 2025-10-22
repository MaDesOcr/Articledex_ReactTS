import { NavLink, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ArticleDetail from './pages/ArticleDetail'
import CreateArticle from './pages/CreateArticle'
import EditArticle from './pages/EditArticle'

export default function App(){
  return (
    <div className="container">
      <header className="header">
        <h1>ArticleDex</h1>
        <nav>
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/create">Ajouter</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/article/:id" element={<ArticleDetail/>}/>
        <Route path="/create" element={<CreateArticle/>}/>
        <Route path="/edit/:id" element={<EditArticle/>}/>
      </Routes>
    </div>
  )
}
