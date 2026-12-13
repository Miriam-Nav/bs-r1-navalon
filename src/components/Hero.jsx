// Recibe los datos del perfil desde App.jsx
export default function Hero({ profile }) {
    // Define los 4 datos rápidos para no repetir el mismo código 4 veces
    const datos = [
        { icono: 'bi-person', titulo: 'Nombre', valor: profile.name },
        { icono: 'bi-envelope', titulo: 'Email', valor: profile.email },
        { icono: 'bi-laptop', titulo: 'Perfil', valor: profile.role },
        { icono: 'bi-github', titulo: 'GitHub', valor: 'Miriam-Nav' },
    ]

    return (
        <header id="inicio" className="cabecera py-5">
            <div className="container py-2">
                    {/* Muestra el rol y el nombre encima de la foto y la presentación */}
                    <div className="mb-4">
                        <span className="etiqueta">{profile.role}</span>
                        <h1 className="display-5 fw-bold mb-0">{profile.name}</h1>
                    </div>

                    <div className="row g-5 align-items-center">

                        {/* Muestra la foto y la barra roja con los iconos de redes */}
                        <div className="col-12 col-md-5">
                            <img
                                src={profile.photo}
                                alt={`Foto de ${profile.name}`}
                                className="foto-sobre-mi"
                            />
                            <div className="barra-foto d-flex justify-content-center gap-4 py-2">
                                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                                    <i className="bi bi-github"></i>
                                </a>
                                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                    <i className="bi bi-linkedin"></i>
                                </a>
                                <a href={`mailto:${profile.email}`} aria-label="Email">
                                    <i className="bi bi-envelope"></i>
                                </a>
                            </div>
                        </div>

                        {/* Muestra la presentación, los datos rápidos y los botones */}
                        <div id="sobre-mi" className="col-12 col-md-7">

                            <p className="text-body-secondary fs-5 mb-4">{profile.bio}</p>

                            {/* Recorre el array de datos y pinta una cajita por cada uno */}
                            <div className="row g-3 mb-4">
                                {datos.map((dato) => (
                                    <div className="col-12 col-sm-6 d-flex gap-3" key={dato.titulo}>
                                        <i className={`bi ${dato.icono} fs-3 text-primary`}></i>
                                        <div>
                                            <div className="small fw-semibold text-primary">
                                                {dato.titulo}
                                            </div>
                                            <div className="small text-body-secondary">
                                                {dato.valor}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <p className="text-body-secondary lh-lg mb-4">{profile.about}</p>

                            {/* Enlaza directamente con las secciones de proyectos y contacto */}
                            <div className="d-flex flex-wrap gap-2">
                                <a href="#proyectos" className="btn btn-primary px-4">
                                    <i className="bi bi-folder2-open me-2"></i>Ver proyectos
                                </a>
                                <a href="#contacto" className="btn btn-outline-secondary px-4">
                                    <i className="bi bi-envelope me-2"></i>Contacto
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
        </header>
    )
}
