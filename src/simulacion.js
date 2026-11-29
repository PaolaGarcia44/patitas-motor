
const Recepcion = require("./dominio/Recepcion");

// Crear la recepción
const recepcion = new Recepcion();

// Registrar las llegadas
const turnos = [
    {
        mascota: "Toby",
        tipo: "General",
        horaLlegada: "08:00",
        motivo: "Control de vacunas"
    },
    {
        mascota: "Max",
        tipo: "General",
        horaLlegada: "08:05",
        motivo: "Revisión de piel"
    },
    {
        mascota: "Luna",
        tipo: "Urgencia",
        horaLlegada: "08:10",
        motivo: "Intoxicación"
    },
    {
        mascota: "Simón",
        tipo: "General",
        horaLlegada: "08:20",
        motivo: "Corte de uñas"
    },
    {
        mascota: "Kira",
        tipo: "Urgencia",
        horaLlegada: "08:25",
        motivo: "Herida en pata"
    },
    {
        mascota: "Nala",
        tipo: "General",
        horaLlegada: "08:40",
        motivo: "Desparasitación"
    },
    {
        mascota: "Rocky",
        tipo: "Urgencia",
        horaLlegada: "09:00",
        motivo: "Dificultad para respirar"
    }
];

// Convertir hora a minutos
function convertirMinutos(hora) {
    const partes = hora.split(":");

    return Number(partes[0]) * 60 + Number(partes[1]);
}

// Convertir minutos a hora
function convertirHora(minutos) {
    let horas = Math.floor(minutos / 60);
    let minutosRestantes = minutos % 60;

    return String(horas).padStart(2, "0") + ":" +
        String(minutosRestantes).padStart(2, "0");
}

// Preparar simulación
let tiempoActual = convertirMinutos("08:00");
let finAtencion = null;
let turnoActual = null;
let indiceLlegada = 0;
let orden = 1;
let resultados = [];
let atendidos = 0;

// Recorrer la mañana
while (atendidos < turnos.length) {

    // Registrar mascotas que ya llegaron
    while (
        indiceLlegada < turnos.length &&
        convertirMinutos(turnos[indiceLlegada].horaLlegada) <= tiempoActual
    ) {
        recepcion.registrarLlegada(turnos[indiceLlegada]);

        indiceLlegada++;
    }

    // Comprobar si terminó la atención anterior
    if (turnoActual !== null && tiempoActual >= finAtencion) {
        turnoActual = null;
        atendidos++;
    }

    // Si el consultorio está libre, llamar al siguiente
    if (turnoActual === null) {

        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {

            turnoActual = siguiente;

            finAtencion = tiempoActual + 20;

            resultados.push({
                orden: orden,
                mascota: siguiente.mascota,
                tipo: siguiente.tipo,
                horaLlegada: siguiente.horaLlegada,
                horaAtencion: convertirHora(tiempoActual),
                minutosEspera: tiempoActual - convertirMinutos(siguiente.horaLlegada),
                finaliza: convertirHora(finAtencion)
            });

            orden++;
        }
    }

    // Avanzar un minuto
    tiempoActual++;
}

// Calcular promedio de espera
let esperaUrgencias = 0;
let cantidadUrgencias = 0;

let esperaGenerales = 0;
let cantidadGenerales = 0;

for (const turno of resultados) {

    if (turno.tipo === "Urgencia") {
        esperaUrgencias += turno.minutosEspera;
        cantidadUrgencias++;
    } else {
        esperaGenerales += turno.minutosEspera;
        cantidadGenerales++;
    }
}

// Mostrar resultados
console.log("SIMULACIÓN DE RECEPCIÓN VETERINARIA");
console.table(resultados);

console.log("PROMEDIOS DE ESPERA");

console.log(
    "Urgencias:",
    (esperaUrgencias / cantidadUrgencias).toFixed(2),
    "minutos"
);

console.log(
    "Generales:",
    (esperaGenerales / cantidadGenerales).toFixed(2),
    "minutos"
);
