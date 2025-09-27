document.getElementById("loginForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const usuario = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensajeError = document.getElementById("mensajeError");

  mensajeError.textContent = "";

  if (usuario === "" || password === "") {
    mensajeError.textContent = "⚠️ Todos los campos son obligatorios.";
    return;
  }

  if (password.length < 8) {
    mensajeError.textContent = "⚠️ La contraseña debe tener al menos 8 caracteres.";
    return;
  }

  if (!/[A-Z]/.test(password)) {
    mensajeError.textContent = "⚠️ La contraseña debe contener al menos una letra mayúscula.";
    return;
  }

  if (!/[a-z]/.test(password)) {
    mensajeError.textContent = "⚠️ La contraseña debe contener al menos una letra minúscula.";
    return;
  }

  if (/\d{3,}/.test(password)) {
    mensajeError.textContent = "⚠️ No se permiten números consecutivos (ej: 123, 456).";
    return;
  }

  mensajeError.style.color = "#4CAF50";
  mensajeError.textContent = "✅ Acceso permitido. Redirigiendo...";

  setTimeout(() => {
    window.location.href = "dashboard.html"; 
  }, 1500);
});
