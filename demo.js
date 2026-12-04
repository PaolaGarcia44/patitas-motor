
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");

const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("./src/dominio/catalogo");

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function convertirMinutos(hora) {
    const partes = hora.split(":");
    return Number(partes[0]) * 60 + Number(partes[1]);
}

function convertirHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const restantes = minutos % 60;

    return String(horas).padStart(2, "0") + ":" +
        String(restantes).padStart(2, "0");
}

function mostrarTitulo(titulo) {
    console.log("\n========================================");
    console.log(titulo);
    console.log("========================================");
}

// ==========================================
// 1. CATÁLOGO DE SERVICIOS
// ==========================================

mostrarTitulo("1. CATÁLOGO DE SERVICIOS");

console.log("Servicios disponibles:", contarServicios(catalogo));
console.log("\nCATÁLOGO COMPLETO:");

listarCatalogo(catalogo, 0);

// ==========================================
// 2. SIMULACIÓN DE LA MAÑANA
// ==========================================

mostrarTitulo("2. SIMULACIÓN DE LA MAÑANA");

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

let tiempoActual = convertirMinutos("08:00");
let finAtencion = null;
let turnoActual = null;
let indiceLlegada = 0;
let resultados = [];

// Ejecutar la simulación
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
                minutosEspera:
                    tiempoActual - convertirMinutos(siguiente.horaLlegada),
                finaliza: convertirHora(finAtencion)
            });
        }
    }

    tiempoActual++;
}

// Mostrar reporte de atención
console.log("\nREPORTE DE ATENCIÓN:");
console.table(resultados);

// Calcular promedios
let totalUrgencias = 0;
let cantidadUrgencias = 0;
let totalGenerales = 0;
let cantidadGenerales = 0;

for (let i = 0; i < resultados.length; i++) {

    if (resultados[i].tipo === "Urgencia") {
        totalUrgencias += resultados[i].minutosEspera;
        cantidadUrgencias++;
    } else {
        totalGenerales += resultados[i].minutosEspera;
        cantidadGenerales++;
    }
}

console.log("\nPROMEDIOS DE ESPERA");

console.log(
    "Urgencias:",
    (totalUrgencias / cantidadUrgencias).toFixed(2),
    "minutos"
);

console.log(
    "Generales:",
    (totalGenerales / cantidadGenerales).toFixed(2),
    "minutos"
);

// ==========================================
// 3. CORRECCIÓN CON DESHACER Y REHACER
// ==========================================

mostrarTitulo("3. CORRECCIÓN DE ERRORES");

const atencionPrueba = {
    fecha: "Sábado",
    motivo: "Revisión de seguimiento",
    veterinario: "Por asignar",
    costo: 0
};

// Registrar por error en Toby
console.log("\n1. Registrando una atención equivocada en Toby.");

editor.agregar("Toby", atencionPrueba);

// Deshacer
console.log("2. Deshaciendo el registro.");
editor.deshacer();

// Rehacer para comprobar que funciona
console.log("3. Rehaciendo el registro.");
editor.rehacer();

// Deshacer nuevamente para corregirlo
console.log("4. Deshaciendo otra vez el registro equivocado.");
editor.deshacer();

// Registrar en la mascota correcta
console.log("5. Registrando la atención correcta en Nala.");
editor.agregar("Nala", atencionPrueba);

console.log("\nError corregido correctamente.");

// ==========================================
// 4. HISTORIALES CLÍNICOS FINALES
// ==========================================

mostrarTitulo("4. HISTORIALES CLÍNICOS FINALES");

for (let i = 0; i < turnos.length; i++) {

    const mascota = turnos[i].mascota;
    const historial = editor.registro.obtenerHistorial(mascota);

    console.log("\nMASCOTA:", mascota);

    console.log("Historial completo:");
    console.table(historial.aArreglo());

    console.log("Del más reciente al más antiguo:");
    historial.imprimirAlReves();
}

// ==========================================
// 5. BÚSQUEDA Y PRECIO DE PAQUETES
// ==========================================

mostrarTitulo("5. BÚSQUEDA DE SERVICIOS Y PAQUETES");

// Buscar un servicio
const nombreServicio = "Gata";

const servicio = buscarServicio(catalogo, nombreServicio);
const ruta = rutaDeServicio(catalogo, nombreServicio);

console.log("\nBÚSQUEDA DE SERVICIO:");

if (servicio !== null && ruta !== null) {

    console.log("Servicio:", servicio.nombre);
    console.log("Precio:", "$" + servicio.precio);
    console.log("Ruta:", ruta.join(" > "));

} else {
    console.log("Servicio no encontrado.");
}

// Buscar la categoría Cirugías
let categoriaCirugias = null;

for (let i = 0; i < catalogo.subcategorias.length; i++) {

    if (catalogo.subcategorias[i].nombre === "Cirugías") {
        categoriaCirugias = catalogo.subcategorias[i];
    }
}

// Calcular precio del paquete
console.log("\nPRECIO DEL PAQUETE:");

if (categoriaCirugias !== null) {

    console.log(
        "Paquete de Cirugías con 10% de descuento:",
        "$" + precioPaquete(categoriaCirugias)
    );
}

console.log("\n========================================");
console.log("FIN DE LA DEMOSTRACIÓN");
console.log("PATITAS MOTOR V1.0");
console.log("========================================");
