
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");

const recepcion = new Recepcion();
const editor = new Editor();

const turnos = [
    { mascota: "Toby", tipo: "General", horaLlegada: "08:00", motivo: "Control de vacunas" },
    { mascota: "Max", tipo: "General", horaLlegada: "08:05", motivo: "Revisión de piel" },
    { mascota: "Luna", tipo: "Urgencia", horaLlegada: "08:10", motivo: "Intoxicación" },
    { mascota: "Simón", tipo: "General", horaLlegada: "08:20", motivo: "Corte de uñas" },
    { mascota: "Kira", tipo: "Urgencia", horaLlegada: "08:25", motivo: "Herida en pata" },
    { mascota: "Nala", tipo: "General", horaLlegada: "08:40", motivo: "Desparasitación" },
    { mascota: "Rocky", tipo: "Urgencia", horaLlegada: "09:00", motivo: "Dificultad para respirar" }
];

// Convertir hora a minutos
function convertirMinutos(hora) {
    const partes = hora.split(":");
    return Number(partes[0]) * 60 + Number(partes[1]);
}

// Convertir minutos a hora
function convertirHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const restantes = minutos % 60;

    return String(horas).padStart(2, "0") + ":" +
        String(restantes).padStart(2, "0");
}

// Variables de la simulación
let tiempoActual = convertirMinutos("08:00");
let finAtencion = null;
let turnoActual = null;
let indiceLlegada = 0;
let resultados = [];

// SIMULACIÓN DE LA MAÑANA
while (resultados.length < turnos.length || turnoActual !== null) {

    // Registrar las mascotas que ya llegaron
    while (
        indiceLlegada < turnos.length &&
        convertirMinutos(turnos[indiceLlegada].horaLlegada) <= tiempoActual
    ) {
        recepcion.registrarLlegada(turnos[indiceLlegada]);
        indiceLlegada++;
    }

    // Registrar la atención cuando termina
    if (turnoActual !== null && tiempoActual >= finAtencion) {

        const atencion = {
            fecha: "Sábado",
            motivo: turnoActual.motivo,
            veterinario: "Por asignar",
            costo: 0
        };

        editor.agregar(turnoActual.mascota, atencion);

        turnoActual = null;
    }

    // Llamar a la siguiente mascota
    if (turnoActual === null) {

        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {

            turnoActual = siguiente;
            finAtencion = tiempoActual + 20;

            resultados.push({
                orden: resultados.length + 1,
                mascota: siguiente.mascota,
                tipo: siguiente.tipo,
                horaLlegada: siguiente.horaLlegada,
                horaAtencion: convertirHora(tiempoActual),
                minutosEspera: tiempoActual - convertirMinutos(siguiente.horaLlegada),
                finaliza: convertirHora(finAtencion)
            });
        }
    }

    tiempoActual++;
}

// CALCULAR PROMEDIOS
const urgencias = resultados.filter(function(turno) {
    return turno.tipo === "Urgencia";
});

const generales = resultados.filter(function(turno) {
    return turno.tipo === "General";
});

function promedio(turnos) {
    let total = 0;

    for (const turno of turnos) {
        total += turno.minutosEspera;
    }

    return (total / turnos.length).toFixed(2);
}

// SIMULAR ERROR DE RECEPCIÓN
console.log("\n========== CORRECCIÓN DE ERROR EN RECEPCIÓN ==========");

const atencionPrueba = {
    fecha: "Sábado",
    motivo: "Revisión de seguimiento",
    veterinario: "Por asignar",
    costo: 0
};

// Registrar por error en Toby
console.log("\nRegistrando atención por error en Toby...");
editor.agregar("Toby", atencionPrueba);

// Deshacer el registro equivocado
console.log("Se detectó el error. Deshaciendo registro...");
editor.deshacer();

// Registrar en la mascota correcta
console.log("Registrando atención en Nala...");
editor.agregar("Nala", atencionPrueba);

console.log("Corrección realizada.");

// REPORTE FINAL DE ATENCIÓN
console.log("\n========== REPORTE FINAL DE ATENCIÓN ==========");

console.table(resultados);

// MOSTRAR PROMEDIOS
console.log("\nPROMEDIOS DE ESPERA");
console.log("Urgencias:", promedio(urgencias), "minutos");
console.log("Generales:", promedio(generales), "minutos");

// MOSTRAR HISTORIALES ACTUALIZADOS
console.log("\n========== HISTORIALES CLÍNICOS ACTUALIZADOS ==========");

for (const turno of turnos) {
    console.log("\nMascota:", turno.mascota);

    const historial = editor.registro.obtenerHistorial(turno.mascota);

    // Mostrar el historial normal
    console.log("Historial completo:");
    console.table(historial.aArreglo());

    // Mostrar el historial al revés
    console.log("Historial del más reciente al más antiguo:");
    historial.imprimirAlReves();
}

// VALIDACIÓN DE SALA VACÍA
console.log("\n========== PRUEBA DE SALA VACÍA ==========");

console.log("Intentando llamar a una mascota...");

const siguiente = recepcion.llamarSiguiente();

console.log("Resultado:", siguiente);

