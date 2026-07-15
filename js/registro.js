const formulario = document.getElementById("registroForm");
const errorContainer = document.getElementById("errorContainer");

function showNotification(message, type = "error") {
    if (type === "error") {
        errorContainer.innerHTML = `
            <div class="error-banner">
                <span>⚠️</span>
                <span>${message}</span>
            </div>
        `;
    } else {
        errorContainer.innerHTML = `
            <div class="success-banner">
                <span>✅</span>
                <span>${message}</span>
            </div>
        `;
    }
}

// Clear error on type
const inputs = formulario.querySelectorAll("input, select");
inputs.forEach(input => {
    input.addEventListener("input", () => {
        errorContainer.innerHTML = "";
    });
});

formulario.addEventListener("submit", function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const tipo = document.getElementById("tipo").value;
    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value;

    if (!tipo) {
        showNotification("Por favor, seleccione un tipo de usuario.");
        return;
    }

    const usuario = {
        nombre,
        apellido,
        tipo,
        correo,
        password
    };

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const existe = usuarios.find(u => u.correo.toLowerCase() === correo.toLowerCase());

    if (existe) {
        showNotification("Este correo ya está registrado.");
        return;
    }

    usuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    showNotification("Cuenta creada correctamente. Redirigiendo...", "success");

    // Pre-fill login credentials or redirect after 1.5s
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
});