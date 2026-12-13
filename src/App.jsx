import { useEffect, useState } from 'react'
// Importa los datos personales y las habilidades desde portfolioData.js (luego añadir projects)
import { profile, skills } from './data/portfolioData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Footer from './components/Footer'

export default function App() {
  // Guarda si el modo oscuro está activo (true) o no (false)
  const [darkMode, setDarkMode] = useState(false)

  // Cambia el atributo data-bs-theme del <html> cuando cambia darkMode para actualizar los colores
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    // Mantiene el footer siempre abajo del todo ocupando al menos toda la pantalla
    <div className="d-flex flex-column min-vh-100">
      {/* Pasa a Navbar el estado del tema y la función para cambiarlo al hacer clic */}
      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode(!darkMode)} />

      {/* Ocupa todo el espacio libre entre la barra y el footer */}
      <main className="flex-grow-1">
        {/* Pasa el objeto profile a Hero como prop */}
        <Hero profile={profile} />
        {/* Pasa el array skills a Skills para pintar las barras de progreso */}
        <Skills skills={skills} />
      </main>

      {/* Pasa profile al Footer para mostrar el email, las redes y el nombre */}
      <Footer profile={profile} />
    </div>
  )
}
