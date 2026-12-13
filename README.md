# BS-R1 — Portfolio personal de una página

Proyecto de la actividad **BS-R1** (*Desarrollo de interfaces con Bootstrap y Tailwind · React, Vue.js y Angular*). Se trata de un portfolio personal de una sola página desarrollado con **React**, **Vite** y **Bootstrap 5**, con diseño responsive y cambio de tema claro/oscuro.

## Instalación y ejecución

Requisitos previos: tener instalado Node.js (versión LTS) y npm.

```bash
# 1. Clonar el repositorio y entrar en la carpeta del proyecto
git clone https://github.com/Miriam-Nav/bs-r1-navalon.git
cd bs-r1-navalon

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
```

## Estructura de componentes y flujo de datos

Los datos estáticos del portfolio (`profile`, `skills` y `projects`) están centralizados en `src/data/portfolioData.js`. El componente principal `src/App.jsx` los importa, gestiona el estado del modo oscuro (`darkMode`) y pasa la información necesaria a cada componente hijo mediante **props**:

- **`Navbar`** (`src/components/Navbar.jsx`): barra de navegación fija con enlaces a todas las secciones (`Inicio`, `Sobre mí`, `Habilidades`, `Proyectos`, `Contacto`), menú hamburguesa colapsable en móvil y botón para alternar entre tema claro y oscuro. Recibe `darkMode` y `onToggleTheme` por props.
- **`Hero`** (`src/components/Hero.jsx`): sección de cabecera y presentación personal con foto, barra de iconos de redes, nombre, perfil profesional, datos rápidos generados con `.map()`, descripción y botones de acceso rápido. Recibe `profile` por props.
- **`Skills`** (`src/components/Skills.jsx`): sección de habilidades en rejilla responsive (`col-12 col-md-6`) con barras de progreso de Bootstrap (`.progress` y `.progress-bar`) generadas con `.map()` y atributos de accesibilidad (`role="progressbar"`, `aria-*`). Recibe el array `skills` por props.
- **`ProjectCard`** (`src/components/ProjectCard.jsx`): tarjeta de Bootstrap (`.card`, `.card-img-top`, `.card-body`, `.card-footer`) que muestra imagen, título, descripción, etiquetas `badge` de tecnologías y enlace al repositorio. Recibe un objeto `project` por props y se renderiza desde `App.jsx` dentro de una rejilla responsive (`col-12 col-md-6 col-lg-4`).
- **`Footer`** (`src/components/Footer.jsx`): pie de página con enlaces de contacto (correo, GitHub y LinkedIn) y año actual calculado dinámicamente con `new Date().getFullYear()`. Recibe `profile` por props.

## Ampliaciones implementadas

- **Modo claro / oscuro**: botón en la barra de navegación que cambia el atributo `data-bs-theme` (`light` / `dark`) en el elemento `<html>` usando `useState` y `useEffect`.
- **Bootstrap Icons**: uso de iconos de la librería oficial `bootstrap-icons` en botones, datos personales, redes sociales y selector de tema.

## CSS propio justificado

La maquetación, rejilla y espaciados están hechos con utilidades de Bootstrap 5. Únicamente se ha añadido un archivo `src/index.css` reducido para definir el color principal personalizado (rojo en modo claro y tono más claro en modo oscuro), el encuadre de las imágenes (`object-fit: cover` y `object-position`) y un efecto suave al pasar el ratón por las tarjetas de proyectos.

## Origen de recursos y referencias

- **Imágenes**: fotografías libres de derechos obtenidas de [Unsplash](https://unsplash.com).
- **Tipografía**: fuente `Inter` cargada desde [Google Fonts](https://fonts.google.com).
- **Documentación oficial**: [React](https://react.dev), [Bootstrap 5](https://getbootstrap.com/docs) y [Bootstrap Icons](https://icons.getbootstrap.com).
- **Apoyo de IA**: se ha utilizado asistencia de IA para resolver dudas de Bootstrap/React, mejorar la estructura responsive y revisar la accesibilidad del código.
