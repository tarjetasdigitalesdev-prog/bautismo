// ============================================
// Tarjeta de Bautismo — Benicio
// ============================================

// --- 1. Reveal on scroll (con red de seguridad) ---
// Si el navegador soporta IntersectionObserver, animamos la aparición.
// Si no lo soporta (algunos in-app browsers viejos), el contenido
// ya es visible por defecto gracias al CSS, así que no hace falta nada más.
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-ok');
  const elementosReveal = document.querySelectorAll('.reveal');

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elementosReveal.forEach((el) => observador.observe(el));
}

// --- 2. Contador regresivo ---
// EDITAR: reemplazar por la fecha y hora reales de la ceremonia
// Formato: 'AAAA-MM-DDTHH:MM:00'
const FECHA_EVENTO = '2026-12-13T11:00:00';

function actualizarContador() {
  const ahora = new Date().getTime();
  const objetivo = new Date(FECHA_EVENTO).getTime();
  const diferencia = objetivo - ahora;

  const elDias = document.getElementById('dias');
  const elHoras = document.getElementById('horas');
  const elMinutos = document.getElementById('minutos');
  const elSegundos = document.getElementById('segundos');

  if (!elDias) return;

  if (diferencia <= 0) {
    elDias.textContent = '00';
    elHoras.textContent = '00';
    elMinutos.textContent = '00';
    elSegundos.textContent = '00';
    return;
  }

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

  elDias.textContent = String(dias).padStart(2, '0');
  elHoras.textContent = String(horas).padStart(2, '0');
  elMinutos.textContent = String(minutos).padStart(2, '0');
  elSegundos.textContent = String(segundos).padStart(2, '0');
}

actualizarContador();
setInterval(actualizarContador, 1000);

// --- 3. Lightbox Galería ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const btnCerrar = document.getElementById('lightbox-cerrar');
const btnPrev = document.getElementById('lightbox-prev');
const btnNext = document.getElementById('lightbox-next');
const imagenes = Array.from(document.querySelectorAll('.galeria .foto img'));
let indiceActual = 0;

if (lightbox && imagenes.length > 0) {
  // Abrir lightbox
  imagenes.forEach((img, index) => {
    img.addEventListener('click', () => {
      indiceActual = index;
      mostrarImagen();
      lightbox.classList.add('activo');
    });
  });

  // Mostrar imagen
  function mostrarImagen() {
    lightboxImg.src = imagenes[indiceActual].src;
  }

  // Cerrar lightbox
  btnCerrar.addEventListener('click', () => {
    lightbox.classList.remove('activo');
  });

  // Cerrar al tocar fuera de la imagen
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('activo');
    }
  });

  // Navegación
  btnPrev.addEventListener('click', () => {
    indiceActual = (indiceActual > 0) ? indiceActual - 1 : imagenes.length - 1;
    mostrarImagen();
  });

  btnNext.addEventListener('click', () => {
    indiceActual = (indiceActual < imagenes.length - 1) ? indiceActual + 1 : 0;
    mostrarImagen();
  });

  // Navegación con teclado
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('activo')) return;
    if (e.key === 'Escape') lightbox.classList.remove('activo');
    if (e.key === 'ArrowLeft') btnPrev.click();
    if (e.key === 'ArrowRight') btnNext.click();
  });
}
