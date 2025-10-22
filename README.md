# 🎮 GameDex — React + TypeScript (Vite)

Catalogue de jeux vidéo connecté à l'API publique **DummyJSON** (endpoints `products`).  
Fonctionnalités : liste, recherche, pagination, detail, favoris (localStorage), création/édition/suppression simulées.

## Lancer le projet
```bash
npm install
npm run dev
```

## Endpoints (DummyJSON)
- `GET https://dummyjson.com/products?limit=20&skip=0`
- `GET https://dummyjson.com/products/search?q=term`
- `GET https://dummyjson.com/products/:id`
- `POST https://dummyjson.com/products/add` (simulation)
- `PUT  https://dummyjson.com/products/:id` (simulation)
- `DELETE https://dummyjson.com/products/:id` (simulation)
