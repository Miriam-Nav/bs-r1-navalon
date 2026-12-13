// Recibe un objeto project por props para pintar una tarjeta
export default function ProjectCard({ project }) {
  return (
    // Usa card con h-100 para igualar la altura de todas las tarjetas y shadow-sm para la sombra
    <article className="card h-100 shadow-sm tarjeta-proyecto">
      {/* Muestra la imagen del proyecto */}
      <img
        src={project.image}
        alt={`Captura del proyecto ${project.title}`}
        className="card-img-top foto-proyecto"
      />

      {/* Muestra el título, la descripción y las tecnologías usadas */}
      <div className="card-body">
        <h3 className="card-title h5 fw-semibold">{project.title}</h3>
        <p className="card-text text-body-secondary small">{project.description}</p>

        {/* Recorre el array de tecnologías y pinta una etiqueta por cada una */}
        <div className="d-flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="badge bg-secondary-subtle text-secondary-emphasis"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Muestra el enlace al repositorio en el pie de la tarjeta */}
      <div className="card-footer bg-transparent border-top-0 pt-0 pb-3">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary btn-sm px-3"
        >
          <i className="bi bi-github me-1"></i>Ver código
        </a>
      </div>
    </article>
  )
}
