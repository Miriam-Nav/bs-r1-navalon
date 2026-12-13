// Recibe por props el estado del modo oscuro y la función para cambiarlo
export default function Navbar({ darkMode, onToggleTheme }) {
    return (
        // Fija la barra arriba al hacer scroll
        <nav className="navbar navbar-expand-lg bg-body border-bottom shadow-sm sticky-top py-3">
            <div className="container">
                {/* Muestra el nombre/logo y vuelve al inicio al pulsar */}
                <a className="navbar-brand fw-bold text-primary" href="#inicio">
                    Miriam.dev
                </a>

                {/* Muestra el botón hamburguesa en móvil para abrir y cerrar el menú */}
                <button
                    className="navbar-toggler border-0"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Abrir menú de navegación"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Agrupa los enlaces del menú (se colapsan en móvil) */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
                        <li className="nav-item">
                            <a className="nav-link" href="#inicio">Inicio</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#sobre-mi">Sobre mí</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#habilidades">Habilidades</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#proyectos">Proyectos</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#contacto">Contacto</a>
                        </li>

                        {/* Alterna entre tema claro y oscuro al hacer clic */}
                        <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                                onClick={onToggleTheme}
                                aria-label="Cambiar tema claro u oscuro"
                            >
                                {/* Cambia el icono (sol o luna) y el texto según darkMode */}
                                <i className={`bi ${darkMode ? 'bi-sun' : 'bi-moon'} me-1`}></i>
                                {darkMode ? 'Claro' : 'Oscuro'}
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}
