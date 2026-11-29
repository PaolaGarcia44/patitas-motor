
const Recepcion = require("../src/dominio/Recepcion");

const recepcion = new Recepcion();

const turnos = [
    { mascota: "Toby", tipo: "General", horaLlegada: "08:00", motivo: "Control de vacunas" },
    { mascota: "Max", tipo: "General", horaLlegada: "08:05", motivo: "Revisión de piel" },
    { mascota: "Luna", tipo: "Urgencia", horaLlegada: "08:10", motivo: "Intoxicación" },
    { mascota: "Simón", tipo: "General", horaLlegada: "08:20", motivo: "Corte de uñas" },
    { mascota: "Kira", tipo: "Urgencia", horaLlegada: "08:25", motivo: "Herida en pata" },
    { mascota: "Nala", tipo: "General", horaLlegada: "08:40", motivo: "Desparasitación" },
    { mascota: "Rocky", tipo: "Urgencia", horaLlegada: "09:00", motivo: "Dificultad para respirar" }
];

function convertirMinutos(hora) {
    const partes = hora.split(":");
    return Number(partes[0]) * 60 + Number(partes[1]);
}

function convertirHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const restantes = minutos % 60;
    return String(horas).padStart(2, "0") + ":" + String(restantes).padStart(2, "0");
}

let tiempoActual = convertirMinutos("08:00");
let finAtencion = null;
let turnoActual = null;
let indiceLlegada = 0;
let resultados = [];

while (resultados.length < turnos.length) {

    while (indiceLlegada < turnos.length &&
        convertirMinutos(turnos[indiceLlegada].horaLlegada) <= tiempoActual) {
        recepcion.registrarLlegada(turnos[indiceLlegada]);
        indiceLlegada++;
    }

    if (turnoActual !== null && tiempoActual >= finAtencion) {
        turnoActual = null;
    }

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

// Calcular promedios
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

console.log("SIMULACIÓN DE RECEPCIÓN VETERINARIA");
console.table(resultados);

console.log("PROMEDIOS DE ESPERA");
console.log("Urgencias:", promedio(urgencias), "minutos");
console.log("Generales:", promedio(generales), "minutos");
