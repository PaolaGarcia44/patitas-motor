
const Cola = require("../src/estructuras/Cola");
const Recepcion = require ("../src/dominio/Recepcion");
/*
// Crear una cola
const recepcion = new Cola();

// Encolar mascotas
recepcion.encolar("Lola");
recepcion.encolar("Toby");
recepcion.encolar("Mía");

// Consultar la fila
console.log("Primera mascota:", recepcion.verFrente());

console.log("Cantidad esperando:", recepcion.tamanio());

// Atender a la primera mascota
console.log("Mascota atendida:", recepcion.desencolar());

// Consultar nuevamente
console.log("Nueva mascota al frente:", recepcion.verFrente());

console.log("Cantidad esperando:", recepcion.tamanio());

// Comprobar si está vacía
console.log("¿La fila está vacía?", recepcion.estaVacia());

// ======================================
// CASO 1: DESENCOLAR UNA COLA VACÍA
// ======================================

console.log("\nCASO 1: COLA VACÍA");

const colaVacia = new Cola();

console.log("Desencolar:", colaVacia.desencolar());
console.log("Frente:", colaVacia.frente);
console.log("Final:", colaVacia.final);
console.log("Tamaño:", colaVacia.tamanio());


// ======================================
// CASO 2: ELIMINAR LA ÚLTIMA MASCOTA
// ======================================

console.log("\nCASO 2: ELIMINAR EL ÚNICO ELEMENTO");

const colaUnElemento = new Cola();

// Agregar una mascota
colaUnElemento.encolar("Lola");

console.log("Mascota agregada:", colaUnElemento.verFrente());

// Retirar a Lola
console.log("Mascota atendida:", colaUnElemento.desencolar());

// Comprobar que quedó vacía
console.log("Frente:", colaUnElemento.frente);
console.log("Final:", colaUnElemento.final);
console.log("Tamaño:", colaUnElemento.tamanio());


// Intentar retirar otra mascota
console.log("Intentar desencolar nuevamente:");
console.log(colaUnElemento.desencolar());


// ==========================================
// NUEVO MINIRETO: CINCO TURNOS VETERINARIOS
// ==========================================

// Crear una cola para los turnos
const colaTurnos = new Cola();

// Crear los cinco turnos en un arreglo
const turnos = [
    {
        mascota: "Lola",
        tutor: "María",
        horaLlegada: "08:00",
        motivo: "Vacunación anual"
    },
    {
        mascota: "Toby",
        tutor: "Carlos",
        horaLlegada: "08:15",
        motivo: "Consulta por cojera"
    },
    {
        mascota: "Mía",
        tutor: "Laura",
        horaLlegada: "08:30",
        motivo: "Control posquirúrgico"
    },
    {
        mascota: "Max",
        tutor: "Andrés",
        horaLlegada: "08:45",
        motivo: "Consulta general"
    },
    {
        mascota: "Luna",
        tutor: "Paula",
        horaLlegada: "09:00",
        motivo: "Limpieza dental"
    }
];

// Agregar todos los turnos a la cola
for (const turno of turnos) {
    colaTurnos.encolar(turno);
}


// Consultar el estado inicial de la recepción
const cantidadInicial = colaTurnos.tamanio();
const primeraEnFila = colaTurnos.verFrente();

// Atender al primer turno
const turnoAtendido = colaTurnos.desencolar();

// Comprobar quién sigue
const siguienteMascota = colaTurnos.verFrente();
const pendientes = colaTurnos.tamanio();

// Guardar los turnos atendidos
const turnosAtendidos = [];

turnosAtendidos.push({
    orden: 1,
    mascota: turnoAtendido.mascota,
    tutor: turnoAtendido.tutor,
    horaLlegada: turnoAtendido.horaLlegada,
    motivo: turnoAtendido.motivo
});

// Atender los turnos restantes
let orden = 2;

while (!colaTurnos.estaVacia()) {
    const turno = colaTurnos.desencolar();

    turnosAtendidos.push({
        orden: orden,
        mascota: turno.mascota,
        tutor: turno.tutor,
        horaLlegada: turno.horaLlegada,
        motivo: turno.motivo
    });

    orden++;
}

// Mostrar todos los turnos en una tabla
console.log("\nRECEPCIÓN VETERINARIA");

console.table(turnosAtendidos);

// Mostrar resumen de la recepción
console.log("RESUMEN DE ATENCIÓN");

console.table([
    {
        descripcion: "Cantidad de turnos iniciales",
        resultado: cantidadInicial
    },
    {
        descripcion: "Primera mascota en la fila",
        resultado: primeraEnFila.mascota
    },
    {
        descripcion: "Primera mascota atendida",
        resultado: turnoAtendido.mascota
    },
    {
        descripcion: "Siguiente mascota después de atender la primera",
        resultado: siguienteMascota.mascota
    },
    {
        descripcion: "Turnos pendientes después de la primera atención",
        resultado: pendientes
    },
    {
        descripcion: "¿La cola está vacía al finalizar?",
        resultado: colaTurnos.estaVacia()
    },
    {
        descripcion: "Frente al finalizar",
        resultado: colaTurnos.frente
    },
    {
        descripcion: "Final al terminar",
        resultado: colaTurnos.final
    },
    {
        descripcion: "Tamaño final",
        resultado: colaTurnos.tamanio()
    }
]);


// ==========================================
// COMPARACIÓN: COLA ENLAZADA VS ARREGLO
// ==========================================

const cantidad = 100000;

// Crear los 100.000 turnos
const turnos = [];

for (let i = 1; i <= cantidad; i++) {
    turnos.push({
        mascota: "Mascota " + i,
        tutor: "Tutor " + i,
        horaLlegada: "08:00",
        motivo: "Consulta general"
    });
}


// ==========================================
// PRUEBA 1: COLA ENLAZADA
// ==========================================

const colaPrueba = new Cola();

// Medir tiempo para encolar
let inicio = Date.now();

for (let i = 0; i < cantidad; i++) {
    colaPrueba.encolar(turnos[i]);
}

let fin = Date.now();

const tiempoEncolarCola = fin - inicio;


// Medir tiempo para desencolar
inicio = Date.now();

for (let i = 0; i < cantidad; i++) {
    colaPrueba.desencolar();
}

fin = Date.now();

const tiempoDesencolarCola = fin - inicio;


// ==========================================
// PRUEBA 2: ARREGLO
// ==========================================

const arreglo = [];

// Medir tiempo para agregar con push
inicio = Date.now();

for (let i = 0; i < cantidad; i++) {
    arreglo.push(turnos[i]);
}

fin = Date.now();

const tiempoPush = fin - inicio;


// Medir tiempo para retirar con shift
inicio = Date.now();

for (let i = 0; i < cantidad; i++) {
    arreglo.shift();
}

fin = Date.now();

const tiempoShift = fin - inicio;


// ==========================================
// MOSTRAR RESULTADOS
// ==========================================

console.log("\nCOMPARACIÓN DE RENDIMIENTO");

console.table([
    {
        estructura: "Cola enlazada",
        encolar: tiempoEncolarCola + " ms",
        desencolar: tiempoDesencolarCola + " ms",
        total: (tiempoEncolarCola + tiempoDesencolarCola) + " ms"
    },
    {
        estructura: "Arreglo",
        encolar: tiempoPush + " ms",
        desencolar: tiempoShift + " ms",
        total: (tiempoPush + tiempoShift) + " ms"
    }
]);

console.log("Cola vacía:", colaPrueba.estaVacia());
console.log("Arreglo vacío:", arreglo.length === 0);
*/


// Crear la recepción
const recepcion = new Recepcion();

// Registrar los turnos del sábado
const turnos = [
    {
        hora: "08:00",
        mascota: "Toby",
        tipo: "General",
        motivo: "Control de vacunas"
    },
    {
        hora: "08:05",
        mascota: "Max",
        tipo: "General",
        motivo: "Revisión de piel"
    },
    {
        hora: "08:10",
        mascota: "Luna",
        tipo: "Urgencia",
        motivo: "Intoxicación"
    },
    {
        hora: "08:20",
        mascota: "Simón",
        tipo: "General",
        motivo: "Corte de uñas"
    },
    {
        hora: "08:25",
        mascota: "Kira",
        tipo: "Urgencia",
        motivo: "Herida en pata"
    },
    {
        hora: "08:40",
        mascota: "Nala",
        tipo: "General",
        motivo: "Desparasitación"
    },
    {
        hora: "09:00",
        mascota: "Rocky",
        tipo: "Urgencia",
        motivo: "Dificultad para respirar"
    }
];

// Registrar todas las llegadas
for (const turno of turnos) {
    recepcion.registrarLlegada(turno);
}

// Consultar las mascotas que serán atendidas
console.log("ORDEN DE ATENCIÓN:");

const ordenAtencion = [];

let turno = recepcion.llamarSiguiente();
let numero = 1;

while (turno !== null) {

    ordenAtencion.push({
        orden: numero,
        mascota: turno.mascota,
        tipo: turno.tipo,
        horaLlegada: turno.hora,
        motivo: turno.motivo
    });

    numero++;

    turno = recepcion.llamarSiguiente();
}

console.table(ordenAtencion);
