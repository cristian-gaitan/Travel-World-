# TravelWorld - Agencia de Viajes y Turismo

Proyecto Final universitario desarrollado con HTML5, CSS3 y JavaScript puro. El sitio es responsive, moderno y listo para publicarse en GitHub Pages.

## Características

- Barra de navegación fija con menú responsive.
- Hero con carrusel de imágenes.
- Buscador de destinos en tiempo real.
- 8 destinos turísticos con tarjetas interactivas.
- Servicios, paquetes turísticos, galería, testimonios, sección de nosotros y contacto.
- Lightbox para la galería.
- Modo oscuro con LocalStorage.
- Validación completa del formulario de reservación.
- Botón para volver arriba.
- Animaciones al hacer scroll.
- Diseño adaptable para desktop, laptop, tablet y smartphone.

## Estructura

```text
TravelWorld/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── destino1.jpg
│   ├── destino2.jpg
│   ├── destino3.jpg
│   └── destino4.jpg
└── README.md
```

## Cómo ejecutar el proyecto

1. Abre la carpeta `TravelWorld`.
2. Haz doble clic en `index.html`.
3. También puedes abrirlo con la extensión Live Server de Visual Studio Code.

No requiere instalación de dependencias porque usa únicamente HTML, CSS y JavaScript.

## Cómo subirlo a GitHub

1. Crea un repositorio nuevo en GitHub.
2. Abre una terminal dentro de la carpeta `TravelWorld`.
3. Ejecuta:

```bash
git init
git add .
git commit -m "Proyecto final TravelWorld"
git branch -M main
git remote add origin https://github.com/tu-usuario/travelworld.git
git push -u origin main
```

## Cómo publicarlo en GitHub Pages

1. Entra al repositorio en GitHub.
2. Ve a `Settings`.
3. Abre la sección `Pages`.
4. En `Build and deployment`, selecciona:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Guarda los cambios.
6. GitHub mostrará la URL pública del sitio.

## Cómo personalizar colores

Abre `css/style.css` y cambia las variables dentro de `:root`:

```css
:root {
  --blue-900: #082f63;
  --blue-700: #0b5ed7;
  --teal-500: #16a3a6;
  --gold-500: #f3b23c;
}
```

## Cómo personalizar imágenes

1. Reemplaza los archivos dentro de `images/`.
2. Conserva los nombres `destino1.jpg`, `destino2.jpg`, `destino3.jpg` y `destino4.jpg`, o actualiza las rutas en `index.html`.
3. Usa imágenes horizontales de buena calidad para obtener mejor resultado visual.

## Cómo personalizar destinos

En `index.html`, busca la sección con `id="destinos"` y modifica cada tarjeta:

- Nombre del destino.
- Descripción.
- Precio.
- Imagen.
- Atributos `data-name` y `data-description`, que son usados por el buscador.

## Autor

Proyecto académico: TravelWorld - Agencia de Viajes y Turismo, 2026.
