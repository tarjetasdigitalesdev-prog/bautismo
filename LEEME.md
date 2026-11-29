# Tarjeta digital — Bautismo de Benicio

## Qué incluye
- `index.html` — la tarjeta (versión para subir a Netlify)
- `css/styles.css` — estilos (paleta celeste + beige)
- `js/script.js` — contador regresivo y animaciones al hacer scroll
- `img/` — carpeta donde van las fotos reales
- `preview-standalone.html` — la tarjeta completa en un solo archivo, para verla rápido en el navegador sin subir nada

## 1. Agregar las fotos
Guardá las fotos dentro de la carpeta `img/` con estos nombres exactos:

| Nombre de archivo | Dónde aparece |
|---|---|
| `portada.jpg` | Foto de portada (arriba de todo) |
| `foto1.jpg` a `foto6.jpg` | Book de fotos (galería) |

Si falta alguna foto, esa sección se muestra con un fondo celeste/beige liso en vez de romperse — no hace falta completar las seis para probar la tarjeta.

## 2. Completar los datos
Abrí `index.html` con un editor de texto (o Notepad/TextEdit) y buscá los textos entre corchetes `[ ]`. Reemplazá cada uno por el dato real, por ejemplo:

- `[FECHA DEL BAUTISMO]` → 13 de diciembre de 2026
- `[NOMBRE DE LA IGLESIA]` / `[DIRECCIÓN DE LA IGLESIA]` / `[HORA DE LA CEREMONIA]`
- `[NOMBRE DEL SALÓN / CASA]` / `[DIRECCIÓN DEL ALMUERZO]` / `[HORA DEL ALMUERZO]`
- `[NOMBRE MADRINA]` y `[NOMBRE PADRINO]`
- `[FECHA LÍMITE DE CONFIRMACIÓN]`
- `[NOMBRE DE LOS PADRES]`

También podés borrar la sección de padrinos (`<section class="seccion padrinos">...</section>`) si no querés incluirla.

## 3. Ajustar el contador regresivo
En `js/script.js`, en la línea:
```
const FECHA_EVENTO = '2026-12-13T11:00:00';
```
cambiá la fecha y hora por la de la ceremonia real, en formato `AAAA-MM-DDTHH:MM:00`.

## 4. Botón de "Ver ubicación"
Hay dos botones "Ver ubicación" (uno para la iglesia y otro para el almuerzo). Reemplazá el `href="#"` por el link de Google Maps de cada lugar.

## 5. Botón de WhatsApp
En el botón "Confirmar por WhatsApp", reemplazá `549XXXXXXXXXX` por el número de WhatsApp real (con código de país, sin espacios ni signos).

## 6. Publicar
Subí la carpeta completa a Netlify (arrastrando la carpeta en netlify.com/drop) para obtener el link para compartir por WhatsApp o redes.
