# Angular Academy

Plataforma educativa frontend construida con HTML, CSS y JavaScript vanilla. Incluye dashboard, catálogo curricular, aula de lecciones, evaluaciones autocorregibles, proyectos y progreso persistido en `localStorage`.

## Ejecutar localmente

No requiere instalación ni servidor de desarrollo. Abre `index.html` en el navegador. Para una experiencia más consistente, puedes servir la carpeta con cualquier servidor estático local.

## Publicar en GitHub Pages

1. Crea un repositorio público en GitHub, por ejemplo `angular-academy`.
2. Sube `index.html`, `css/`, `js/` y `README.md` a la raíz.
3. En GitHub entra en **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige `main` y `/ (root)`, guarda y espera la publicación.

## Funcionalidades

- Navegación SPA con hash routes.
- Dashboard con métricas y siguiente lección.
- Cursos y módulos con lecciones didácticas.
- Lecciones con ejemplos, objetivos y documentación de referencia.
- Evaluaciones con calificación y explicación de respuestas.
- Checklists de proyectos.
- Seguimiento de lecciones, pruebas y proyectos mediante `localStorage`.
- Búsqueda de contenido con `Ctrl/Cmd + K` o el campo de búsqueda.
- Tema oscuro/claro y diseño responsive.

## Estructura

```text
angular-academy/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    ├── data.js
    └── app.js
```

## Personalización

El temario, las lecciones, las preguntas y los proyectos se editan en `js/data.js`. La navegación, el renderizado y la persistencia están en `js/app.js`. Los estilos se encuentran en `css/styles.css`.

## Alcance y siguientes mejoras

Esta versión es una plataforma de estudio estática: el progreso vive en el navegador y no se sincroniza entre dispositivos. El laboratorio presenta ejemplos y ejercicios guiados, pero todavía no ejecuta TypeScript/Angular dentro de un sandbox. Para una siguiente iteración se puede añadir un editor embebido con ejecución aislada, backend de usuarios, sincronización en la nube y analíticas.

El contenido es una ruta de estudio práctica, no una certificación oficial. Contrasta las APIs y los comandos con la documentación correspondiente a la versión Angular/TypeScript de cada proyecto.

## Documentación oficial

- https://angular.dev/overview
- https://angular.dev/guide/components
- https://angular.dev/guide/routing
- https://angular.dev/guide/signals
- https://angular.dev/guide/forms
- https://www.typescriptlang.org/docs/handbook/intro.html
