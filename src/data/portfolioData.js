// Guarda los datos personales para la cabecera y el pie de página
export const profile = {
  name: 'Miriam Navalón',
  role: 'Desarrolladora Web Front-End',
  bio: 'Estudiante de desarrollo de interfaces web apasionada por crear experiencias limpias, accesibles y adaptables a cualquier dispositivo.',
  about: 'Me enfoco en combinar diseño y código usando tecnologías modernas como React, Vue, Angular, Bootstrap y Tailwind CSS. Disfruto aprendiendo buenas prácticas y cuidando cada detalle visual.',
  photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  email: 'miriam.navalon@ejemplo.com',
  github: 'https://github.com/Miriam-Nav',
  linkedin: 'https://linkedin.com',
}

// Guarda la lista de habilidades para las barras de progreso
export const skills = [
  { id: 1, name: 'HTML5 y Semántica', level: 90, color: 'bg-primary' },
  { id: 2, name: 'CSS3 y Bootstrap 5', level: 85, color: 'bg-info' },
  { id: 3, name: 'JavaScript (ES6+)', level: 80, color: 'bg-warning' },
  { id: 4, name: 'React', level: 75, color: 'bg-success' },
  { id: 5, name: 'Git y GitHub', level: 85, color: 'bg-secondary' },
]

// Guarda la lista de proyectos para generar las tarjetas con .map
export const projects = [
  {
    id: 1,
    title: 'Web de Cafetería',
    description: 'Página responsive con carta dinámica, carrusel de fotos y tabla de horarios hecha con Vue y Bootstrap.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
    tech: ['Vue.js', 'Bootstrap 5'],
    repoUrl: 'https://github.com/Miriam-Nav',
  },
  {
    id: 2,
    title: 'Club Deportivo Local',
    description: 'Portal informativo con actividades, horarios semanales y equipo de monitores desarrollado en Angular.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80',
    tech: ['Angular', 'Bootstrap 5'],
    repoUrl: 'https://github.com/Miriam-Nav',
  },
  {
    id: 3,
    title: 'Ficha de Producto Tech',
    description: 'Página estilo tienda online con galería interactiva, selector de color y reseñas hecha con React y Tailwind.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    tech: ['React', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Miriam-Nav',
  },
]
