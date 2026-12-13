import { useEffect, useState } from 'react'
// Importa los datos personales, habilidades y proyectos desde portfolioData.js
import { profile, skills, projects } from './data/portfolioData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import ProjectCard from './components/ProjectCard'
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

        {/* Muestra la sección de proyectos con rejilla responsive */}
        <section id="proyectos" className="py-5 bg-body-tertiary border-top">
          <div className="container">
            <span className="etiqueta">Mi trabajo</span>
            <h2 className="h2 fw-bold mb-4">Proyectos</h2>

            {/* Recorre projects y pinta 1 tarjeta por fila en móvil, 2 en tablet y 3 en escritorio */}
            <div className="row g-4">
              {projects.map((project) => (
                <div className="col-12 col-md-6 col-lg-4" key={project.id}>
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Pasa profile al Footer para mostrar el email, las redes y el nombre */}
      <Footer profile={profile} />
    </div>
  )
}
