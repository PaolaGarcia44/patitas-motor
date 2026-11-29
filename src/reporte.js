const RegistroClinico = require("./dominio/RegistroClinico");

// Crear el registro clínico
const registroGeneral = new RegistroClinico();


// ==========================================
// REGISTRAR ATENCIONES DE LOLA
// ==========================================

registroGeneral.registrarAtencion("Lola", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

registroGeneral.registrarAtencion("Lola", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

registroGeneral.registrarAtencion("Lola", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});


// ==========================================
// REGISTRAR ATENCIONES DE TOBY
// ==========================================

registroGeneral.registrarAtencion("Toby", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
});

registroGeneral.registrarAtencion("Toby", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
});

registroGeneral.registrarAtencion("Toby", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});


// ==========================================
// REGISTRAR ATENCIONES DE MÍA
// ==========================================

registroGeneral.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

registroGeneral.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});


// ==========================================
// GENERAR REPORTE POR MASCOTA
// ==========================================

// Identificar las atenciones de vacunación
function esVacunacion(atencion) {
    return atencion.motivo === "Vacunación anual";
}
function generarReporte(mascota, tipo) {

    const historial = registroGeneral.obtenerHistorial(mascota);

    let total = 0;

    console.log("\n=================================");
    console.log("HISTORIAL DE " + mascota + " (" + tipo + ")");
    console.log("=================================");

    historial.recorrer(function(atencion) {

        console.log("Fecha:", atencion.fecha);
        console.log("Motivo:", atencion.motivo);
        console.log("Veterinario:", atencion.veterinario);
        console.log("Costo:", atencion.costo);

        total = total + atencion.costo;

        console.log("-----------------------------");
    });

    console.log("Número de atenciones:", historial.obtenerTamanio());
// Buscar la última vacunación
const ultimaVacunacion = historial.buscar(esVacunacion);

console.log("Última vacunación:");

if (ultimaVacunacion !== null) {
    console.log("Fecha:", ultimaVacunacion.fecha);
    console.log("Veterinario:", ultimaVacunacion.veterinario);
} else {
    console.log("Sin registro");
}
    console.log("Costo total: $" + total.toLocaleString("es-CO"));
}


// ==========================================
// MOSTRAR LOS REPORTES
// ==========================================

generarReporte("Lola", "gata");
generarReporte("Toby", "perro");
generarReporte("Mía", "gata");
