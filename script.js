const form = document.getElementById("form-contacto");
const mensaje = document.getElementById("mensaje-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const modelo = document.getElementById("modelo").value;

  if (!nombre || !email || !modelo) {
    mensaje.textContent = "Todos los campos son obligatorios.";
    mensaje.style.color = "#b00020"; //  rojo accesible
    return;
  }

  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!correoValido) {
    mensaje.textContent = "Escribe un correo válido";
    mensaje.style.color = "#b00020"; //  rojo accesible
    return;
  }

  mensaje.textContent = `Gracias, ${nombre}. Recibimos tu solicitud para el modelo ${modelo}.`;
  mensaje.style.color = "#1b5e20"; //  verde accesible
  form.reset();
});