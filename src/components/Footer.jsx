// Recibe profile para mostrar el email, las redes y el nombre
export default function Footer({ profile }) {
    // Calcula el año actual con JavaScript para no cambiarlo a mano
    const currentYear = new Date().getFullYear()

    return (
        <footer id="contacto" className="py-5 border-top bg-body-tertiary mt-auto">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-10">
                        <div className="row align-items-center g-4">
                            {/* Muestra el texto de contacto */}
                            <div className="col-12 col-md-7">
                                <h2 className="h5 fw-semibold mb-2">Contacto</h2>
                                <p className="text-body-secondary small mb-0">
                                    Puedes escribirme directamente o visitar mis perfiles en redes.
                                </p>
                            </div>

                            {/* Muestra los botones de email y redes sociales */}
                            <div className="col-12 col-md-5 d-flex flex-wrap gap-2 justify-content-md-end">
                                <a
                                    href={`mailto:${profile.email}`}
                                    className="btn btn-primary btn-sm rounded-pill px-3"
                                >
                                    <i className="bi bi-envelope me-1"></i>Email
                                </a>
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                                >
                                    <i className="bi bi-github me-1"></i>GitHub
                                </a>
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                                >
                                    <i className="bi bi-linkedin me-1"></i>LinkedIn
                                </a>
                            </div>
                        </div>

                        <hr className="my-4" />

                        {/* Muestra el año actual y el nombre */}
                        <p className="text-body-secondary small mb-0">
                            © {currentYear} {profile.name}
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
