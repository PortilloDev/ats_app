# ATS CV Builder

Editor de CV en el navegador, sin instalación ni dependencias.

## Uso
1. Abre `index.html` con doble clic. Mejor en Chrome, porque su PDF es el más fiel.
2. **Contenido**: edita los textos y añade, duplica, reordena (↑ ↓) o elimina secciones y elementos. Usa `**texto**` para poner negrita.
3. **Formato**: cambia fuentes, tamaños, pesos, márgenes, espacios, colores, la posición de la columna lateral y el estilo de las etiquetas. También tiene 4 preajustes.
4. **Exportar PDF**: en el diálogo de impresión elige «Guardar como PDF». Pon los márgenes en «Ninguno» y activa «Gráficos de fondo».
5. **Descargar JSON / Importar JSON**: sirven para guardar varias versiones del CV, por ejemplo una por oferta.

Los cambios se guardan solos en el navegador (localStorage). Cuando una versión te guste, descarga el JSON: si borras los datos del navegador, se pierde lo que no hayas exportado.

La vista previa marca con una línea roja dónde acaba cada página A4.

## Por qué es compatible con ATS
- El texto es real y se puede seleccionar. No hay imágenes ni tablas.
- En el HTML, la columna principal va antes que la lateral. Así un ATS lee primero la experiencia aunque visualmente haya dos columnas.

## Estructura
- `index.html`: la interfaz.
- `css/cv.css`: la plantilla del CV. Usa variables CSS que se controlan desde la pestaña Formato.
- `css/app.css`: los estilos del editor.
- `js/default-data.js`: el contenido por defecto (el que se recupera con «Restablecer»).
- `js/app.js`: la lógica, los controles de formato (`FORMAT_GROUPS`) y los preajustes (`PRESETS`).

Las fuentes se cargan de Google Fonts, así que hace falta internet. Sin conexión se usan Arial o Georgia.
