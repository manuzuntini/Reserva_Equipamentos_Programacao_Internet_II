# Frontend (Vue 3 + Vuetify 3)
- Rotas: `/listagem`, `/crud`, `/sobre`
- Persistência com **localStorage** + sincronização com **API** (fallback offline)
- Executar:
```bash
npm install
npm run dev
```
- Configuração da API:
  - Dev usa **proxy** do Vite para `http://localhost:5174` (ver `vite.config.js`).
  - Ou crie `.env` com `VITE_API_URL=http://localhost:5174/api`.
