// Mostrar mensaje de bienvenida como toast
document.addEventListener('DOMContentLoaded', () => {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = '¡Bienvenido/a al Día del Idioma!';
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 200);
  setTimeout(() => toast.classList.remove('show'), 4000);

  // Mostrar dato curioso
  const btnCurioso = document.getElementById('datoCuriosoBtn');
  if (btnCurioso) {
    btnCurioso.addEventListener('click', () => {
      const parrafo = document.getElementById('datoCurioso');
      parrafo.textContent = '¿Sabías que el español está entre los idiomas más hablados del mundo?';
      parrafo.classList.remove('oculto');
    });
  }

  // Cambiar fondo
  const botonFondo = document.getElementById('cambiarFondo');
  if (botonFondo) {
    botonFondo.addEventListener('click', () => {
      const colores = ['#F8F7F9', '#FFBFD8', '#D7BFBE', '#ADCAE5', '#F782A7'];
      let nuevoColor = colores[Math.floor(Math.random() * colores.length)];
      document.body.style.backgroundColor = nuevoColor;
    });
  }
});
