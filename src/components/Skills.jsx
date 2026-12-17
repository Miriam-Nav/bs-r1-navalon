// Recibe el array de habilidades desde App.jsx
export default function Skills({ skills }) {
  return (
    <section id="habilidades" className="py-5">
      <div className="container">
        {/* Etiqueta y título de la sección */}
        <span className="etiqueta">Lo que sé hacer</span>
        <h2 className="h2 fw-bold mb-4">Habilidades</h2>

        {/* Crea una fila responsive: 1 columna en móvil y 2 desde tablet */}
        <div className="row g-4">
          {skills.map((skill) => (
            <div className="col-12 col-md-6" key={skill.id}>
              {/* Nombre a la izquierda y porcentaje a la derecha */}
              <div className="d-flex justify-content-between mb-2">
                <span className="fw-medium">{skill.name}</span>
                <span className="text-body-secondary small">{skill.level}%</span>
              </div>

              {/* Pinta la barra de progreso de Bootstrap con atributos de accesibilidad */}
              <div
                className="progress"
                role="progressbar"
                aria-label={skill.name}
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
                style={{ height: '8px' }}
              >
                <div
                  className="progress-bar bg-primary"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
