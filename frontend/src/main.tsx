import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Si quedó abierta una página de antes de publicar, sus módulos viejos ya no
// están en el servidor: se recarga una vez para traer la versión nueva.
window.addEventListener('vite:preloadError', (event) => {
  try {
    if (sessionStorage.getItem('cpr:reload-after-deploy')) return
    sessionStorage.setItem('cpr:reload-after-deploy', '1')
  } catch {
    return
  }
  event.preventDefault()
  window.location.reload()
})
window.addEventListener('load', () => {
  setTimeout(() => {
    try { sessionStorage.removeItem('cpr:reload-after-deploy') } catch { /* sin almacenamiento */ }
  }, 10000)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
