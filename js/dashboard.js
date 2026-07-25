const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuario) {
    window.location.href = "index.html";
} else {
    // Set greeting text
    document.getElementById("saludo").innerHTML = `Hola, ${usuario.nombre}`;
    
    // Set profile avatar letter
    const avatar = document.getElementById("avatarLetter");
    if (avatar) {
        avatar.innerHTML = usuario.nombre.charAt(0).toUpperCase();
    }
}

// Display date
const hoy = new Date();
document.getElementById("fecha").innerHTML = hoy.toLocaleDateString("es-EC", {
    weekday: "long",
    day: "numeric",
    month: "long"
});

// Seed mock data if not set yet, so the app is immediately alive and visual
function seedMockData() {
    if (!localStorage.getItem("medicamentos")) {
        const defaultMeds = [
            { id: 1, nombre: "Paracetamol", dosis: "500mg", hora: "08:00", tomado: true },
            { id: 2, nombre: "Ibuprofeno", dosis: "400mg", hora: "14:00", tomado: false },
            { id: 3, nombre: "Vitamina C", dosis: "1g", hora: "20:00", tomado: false }
        ];
        localStorage.setItem("medicamentos", JSON.stringify(defaultMeds));
    }
    
    if (!localStorage.getItem("citas")) {
        const defaultCitas = [
            { id: 1, doctor: "Dr. Carlos Mendoza", especialidad: "Cardiólogo", fecha: "2026-07-15", hora: "10:30" },
            { id: 2, doctor: "Dra. Ana Rivas", especialidad: "Pediatra", fecha: "2026-07-22", hora: "15:00" }
        ];
        localStorage.setItem("citas", JSON.stringify(defaultCitas));
    }

    if (!localStorage.getItem("alertas")) {
        const defaultAlertas = [
            { id: 1, texto: "Presión arterial ligeramente elevada hoy por la mañana.", fecha: "Hoy", leida: false },
            { id: 2, texto: "Recordatorio: Tu cita con el Dr. Mendoza es la próxima semana.", fecha: "Ayer", leida: false }
        ];
        localStorage.setItem("alertas", JSON.stringify(defaultAlertas));
    }
}

seedMockData();

// Update Stats from LocalStorage dynamically
function updateDashboardStats() {
    const meds = JSON.parse(localStorage.getItem("medicamentos")) || [];
    const citas = JSON.parse(localStorage.getItem("citas")) || [];
    const alertas = JSON.parse(localStorage.getItem("alertas")) || [];

    // Calculate pending meds
    const pendingMedsCount = meds.filter(m => !m.tomado).length;
    document.getElementById("medPendientesCount").innerText = pendingMedsCount;

    // Display next appointment
    if (citas.length > 0) {
        // Sort appointments by date
        const sortedCitas = citas.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
        const nextCita = sortedCitas[0];
        
        // Format next appointment date
        const citaDate = new Date(nextCita.fecha + "T" + nextCita.hora);
        const options = { day: 'numeric', month: 'short' };
        
        document.getElementById("proxCitaFecha").innerText = nextCita.doctor;
        document.getElementById("proxCitaTime").innerText = citaDate.toLocaleDateString("es-EC", options) + " " + nextCita.hora;
    } else {
        document.getElementById("proxCitaFecha").innerText = "Sin citas programadas";
        document.getElementById("proxCitaTime").innerText = "--:--";
    }

    // Alert count
    const activeAlertsCount = alertas.filter(a => !a.leida).length;
    document.getElementById("alertasCount").innerText = activeAlertsCount;
}

updateDashboardStats();

// Cerrar sesión
document.getElementById("cerrarSesion").addEventListener("click", () => {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";
});

// Hamburger Menu Control
const hamburgerBtn = document.getElementById("hamburgerBtn");
const closeMenuBtn = document.getElementById("closeMenuBtn");
const menuOverlay = document.getElementById("menuOverlay");

if (hamburgerBtn && menuOverlay) {
    hamburgerBtn.addEventListener("click", () => {
        menuOverlay.classList.add("active");
    });
}

if (closeMenuBtn && menuOverlay) {
    closeMenuBtn.addEventListener("click", () => {
        menuOverlay.classList.remove("active");
    });
}

if (menuOverlay) {
    menuOverlay.addEventListener("click", (e) => {
        if (e.target === menuOverlay) {
            menuOverlay.classList.remove("active");
        }
    });
}