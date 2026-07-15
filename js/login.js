const formulario = document.getElementById("loginForm");
const errorContainer = document.getElementById("errorContainer");
const correoInput = document.getElementById("loginCorreo");
const passwordInput = document.getElementById("loginPassword");

function showError(message) {
    errorContainer.innerHTML = `
        <div class="error-banner">
            <span>⚠️</span>
            <span>${message}</span>
        </div>
    `;
}

// Clear error on type
[correoInput, passwordInput].forEach(input => {
    input.addEventListener("input", () => {
        errorContainer.innerHTML = "";
    });
});

formulario.addEventListener("submit", function(e){
    e.preventDefault();

    const correo = correoInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    
    // Find user
    const usuario = usuarios.find(u => u.correo.toLowerCase() === correo && u.password === password);

    if (usuario) {
        localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
        window.location.href = "dashboard.html";
    } else {
        // Fallback for default test account to make it super easy to log in/test
        if (correo === "test@cuidamed.com" && password === "123456") {
            const defaultUser = {
                nombre: "Juan",
                apellido: "Pérez",
                tipo: "Paciente",
                correo: "test@cuidamed.com"
            };
            localStorage.setItem("usuarioActivo", JSON.stringify(defaultUser));
            window.location.href = "dashboard.html";
            return;
        }

        showError("Correo o contraseña incorrectos.");
    }
});