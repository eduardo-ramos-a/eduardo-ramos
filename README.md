# Portafolio - Eduardo Ramos

Portafolio personal hecho durante el bootcamp de desarrollo full stack. Sitio estático con HTML, CSS y JavaScript sin frameworks.

## Páginas

- **Home**: presentación, skills, cheatsheets y proyectos.
- **About**: experiencia y formación.
- **Recursos**: enlaces útiles agrupados por categoría.
- **Cheatsheets**: guías rápidas de HTML, CSS y JavaScript.
- **Contacto**: formulario con FormSubmit y página de agradecimiento.

## Funciones

- Header y footer compartidos, generados con JavaScript.
- Modo oscuro.
- Menú hamburguesa en móvil.
- Widget del clima según tu ubicación (WeatherAPI).
- Listas de skills, cheatsheets y recursos generadas desde archivos de datos.

## Estructura

- Paginas HTML `index.html`, `about.html`, `recursos.html`, `contacto.html`, `thank-you.html`, `cheatsheet-html.html`, `cheatsheet-css.html`, `cheatsheet-js.html`
- `css/` estilos
- `js/utils/` modo oscuro, menú, clima, generadores de listas
- `js/templates/` partes comunes de header, footer, icono
- `assets/` imágenes e iconos
- `data/` datos de recursos

```
├── README.md
├── about.html
├── assets
│   ├── fonts
│   └── img
├── cheatsheet-css.html
├── cheatsheet-html.html
├── cheatsheet-js.html
├── contacto.html
├── css
│   ├── reset.css
│   └── styles.css
├── index.html
├── js
│   ├── data
│   ├── main.js
│   ├── templates
│   └── utils
├── package-lock.json
├── package.json
├── recursos.html
└── thank-you.html
```
