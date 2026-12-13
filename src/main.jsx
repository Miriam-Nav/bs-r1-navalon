import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Carga Bootstrap (estilos y JS para el menú hamburguesa en móvil) y los iconos
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

// Carga los estilos propios después de Bootstrap para poder cambiar sus colores
import './index.css'
import App from './App.jsx'

// Busca el <div id="root"> de index.html y pinta dentro toda la app
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
