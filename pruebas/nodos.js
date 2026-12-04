
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");
//dia 1 semana 2: 1 minireto

/* // Primera atención: vacunación
const atencion1 = {
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
};

// Segunda atención: control de peso
const atencion2 = {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
};

// Tercera atención: limpieza dental
const atencion3 = {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
};

// Crear los nodos
const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

// Mostrar resultados
console.log(nodo1);
console.log(nodo2);
console.log(nodo3);


// Enlazar los nodos cronológicamente
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

// Guardar referencia al primer nodo
const cabeza = nodo1;

// Mostrar la cabeza
console.log(cabeza);




// PRIMER WHILE: mostrar las atenciones
let actual = cabeza;

while (actual !== null) {
    console.log(actual.dato);

    actual = actual.siguiente;
}

//  SEGUNDO WHILE: sumar los costos
let total = 0;

actual = cabeza;

while (actual !== null) {
    total += actual.dato.costo;

    actual = actual.siguiente;
}

console.log("Costo total:", total); 

//dia 1 semana 2: 2 minireto

const historialLola = new ListaEnlazada();
console.log(historialLola);

// Agregar al final
historialLola.agregarAlFinal({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
});

// Agregar al inicio
historialLola.agregarAlInicio({
    fecha: "15/01",
    motivo: "Primera consulta",
    veterinario: "Dr. Gómez",
    costo: 50000
});
console.log(historialLola);

// PRUEBA 1: recorrer la lista
console.log("Historial veterinario de Lola:");

historialLola.recorrer(function(atencion) {
    console.log(atencion);
});

// PRUEBA 2: convertir la lista en un arreglo
console.log("Historial convertido en arreglo:");

console.log(historialLola.aArreglo());

// Comprobar cuando está vacía
console.log("¿La lista está vacía?");
console.log(historialLola.estaVacia());

console.log("Cantidad de atenciones:");
console.log(historialLola.obtenerTamanio());

//dia 1 semana 2: 3 minireto

// Función para buscar una vacunación
function esVacunacion(atencion) {
    return atencion.motivo === "Vacunación";
}

// Buscar la atención
console.log("Atención encontrada:");

console.log(historialLola.buscar(esVacunacion));

// Buscar algo que no existe
function esCirugia(atencion) {
    return atencion.motivo === "Cirugía";
}

console.log("Buscar cirugía:");

console.log(historialLola.buscar(esCirugia));


// Agregar control de peso
historialLola.agregarAlFinal({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

// Agregar limpieza dental
historialLola.agregarAlFinal({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});


// Crear la condición de búsqueda
function buscarControl(atencion) {
    return atencion.motivo === "Control de peso";
}

// Nueva atención que queremos insertar
const nuevaAtencion = {
    fecha: "10/04",
    motivo: "Consulta general",
    veterinario: "Dr. Gómez",
    costo: 60000
};

// Insertar después del control de peso
const resultado = historialLola.insertarDespuesDe(
    buscarControl,
    nuevaAtencion
);

// Mostrar resultados
console.log("¿Se pudo insertar?", resultado);

console.log("Historial actualizado:");
console.dir(historialLola.aArreglo(), { depth: null });

console.log("Tamaño:", historialLola.obtenerTamanio());
console.log("Última atención:", historialLola.cola.dato);


// dia 1 semana 2: 4 minireto
// ELIMINAR ATENCIONES

// Buscar la primera consulta
function buscarPrimeraConsulta(atencion) {
    return atencion.motivo === "Primera consulta";
}

// Buscar la limpieza dental
function buscarLimpieza(atencion) {
    return atencion.motivo === "Limpieza dental";
}


// ==================================
// CASO 1: ELIMINAR LA CABEZA
// ==================================

console.log("\nCASO 1: ELIMINAR LA CABEZA");

const eliminadaCabeza = historialLola.eliminar(buscarPrimeraConsulta);

console.log("Atención eliminada:", eliminadaCabeza);
console.log("Nueva cabeza:", historialLola.cabeza.dato);
console.log("Cola:", historialLola.cola.dato);
console.log("Tamaño:", historialLola.tamanio);


// ==================================
// CASO 2: ELIMINAR UN NODO INTERMEDIO
// ==================================

console.log("\nCASO 2: ELIMINAR UN NODO INTERMEDIO");

// Ya tienes creada la función buscarControl anteriormente
const eliminadoIntermedio = historialLola.eliminar(buscarControl);

console.log("Atención eliminada:", eliminadoIntermedio);
console.log("Nueva cabeza:", historialLola.cabeza.dato);
console.log("Cola:", historialLola.cola.dato);
console.log("Tamaño:", historialLola.tamanio);


// ==================================
// CASO 3: ELIMINAR LA COLA
// ==================================

console.log("\nCASO 3: ELIMINAR LA COLA");

const eliminadaCola = historialLola.eliminar(buscarLimpieza);

console.log("Atención eliminada:", eliminadaCola);
console.log("Nueva cabeza:", historialLola.cabeza.dato);
console.log("Nueva cola:", historialLola.cola.dato);
console.log("Tamaño:", historialLola.tamanio);


// Mostrar el historial final
console.log("\nHISTORIAL FINAL:");

console.dir(historialLola.aArreglo(), { depth: null });
 

 // DIA 1 SEMANA 2: CASOS BORDE

// Condiciones para las pruebas
function buscarVacunacionBorde(atencion) {
    return atencion.motivo === "Vacunación";
}

function buscarPrimeraConsultaBorde(atencion) {
    return atencion.motivo === "Primera consulta";
}

function buscarLimpiezaBorde(atencion) {
    return atencion.motivo === "Limpieza dental";
}

function buscarCirugiaBorde(atencion) {
    return atencion.motivo === "Cirugía";
}

function buscarControlBorde(atencion) {
    return atencion.motivo === "Control de peso";
}


// ==========================================
// CASO 1: ELIMINAR EN UNA LISTA VACÍA
// ==========================================

console.log("\nCASO 1: ELIMINAR EN LISTA VACÍA");

const listaVacia = new ListaEnlazada();

const eliminadaVacia = listaVacia.eliminar(buscarVacunacionBorde);

console.log("Dato eliminado:", eliminadaVacia);
console.log("Cabeza:", listaVacia.cabeza);
console.log("Cola:", listaVacia.cola);
console.log("Tamaño:", listaVacia.tamanio);


// ==========================================
// CASO 2: ELIMINAR EL ÚNICO NODO
// ==========================================

console.log("\nCASO 2: ELIMINAR EL ÚNICO NODO");

const listaUnNodo = new ListaEnlazada();

listaUnNodo.agregarAlFinal({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
});

const eliminadaUnica = listaUnNodo.eliminar(buscarVacunacionBorde);

console.log("Dato eliminado:", eliminadaUnica);
console.log("Cabeza:", listaUnNodo.cabeza);
console.log("Cola:", listaUnNodo.cola);
console.log("Tamaño:", listaUnNodo.tamanio);


// ==========================================
// CASO 3: ELIMINAR LA CABEZA
// ==========================================

console.log("\nCASO 3: ELIMINAR LA CABEZA");

const listaCabeza = new ListaEnlazada();

listaCabeza.agregarAlFinal({
    motivo: "Primera consulta",
    costo: 50000
});

listaCabeza.agregarAlFinal({
    motivo: "Vacunación",
    costo: 85000
});

listaCabeza.agregarAlFinal({
    motivo: "Limpieza dental",
    costo: 150000
});

const eliminadaCabezaBorde = listaCabeza.eliminar(buscarPrimeraConsultaBorde);

console.log("Dato eliminado:", eliminadaCabezaBorde);
console.log("Nueva cabeza:", listaCabeza.cabeza.dato);
console.log("Cola:", listaCabeza.cola.dato);
console.log("Tamaño:", listaCabeza.tamanio);


// ==========================================
// CASO 4: ELIMINAR LA COLA
// ==========================================

console.log("\nCASO 4: ELIMINAR LA COLA");

const listaCola = new ListaEnlazada();

listaCola.agregarAlFinal({
    motivo: "Vacunación",
    costo: 85000
});

listaCola.agregarAlFinal({
    motivo: "Control de peso",
    costo: 40000
});

listaCola.agregarAlFinal({
    motivo: "Limpieza dental",
    costo: 150000
});

const eliminadaColaBorde = listaCola.eliminar(buscarLimpiezaBorde);

console.log("Dato eliminado:", eliminadaColaBorde);
console.log("Cabeza:", listaCola.cabeza.dato);
console.log("Nueva cola:", listaCola.cola.dato);
console.log("Siguiente de la cola:", listaCola.cola.siguiente);
console.log("Tamaño:", listaCola.tamanio);


// ==========================================
// CASO 5: ELIMINAR ALGO QUE NO EXISTE
// ==========================================

console.log("\nCASO 5: ELIMINAR ALGO QUE NO EXISTE");

const listaNoExiste = new ListaEnlazada();

listaNoExiste.agregarAlFinal({
    motivo: "Vacunación",
    costo: 85000
});

listaNoExiste.agregarAlFinal({
    motivo: "Control de peso",
    costo: 40000
});

const eliminadaInexistente = listaNoExiste.eliminar(buscarCirugiaBorde);

console.log("Dato eliminado:", eliminadaInexistente);
console.log("Historial:", listaNoExiste.aArreglo());
console.log("Tamaño:", listaNoExiste.tamanio);


// ==========================================
// CASO 6: INSERTAR DESPUÉS DE LA COLA
// ==========================================

console.log("\nCASO 6: INSERTAR DESPUÉS DE LA COLA");

const listaInsertarCola = new ListaEnlazada();

listaInsertarCola.agregarAlFinal({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
});

listaInsertarCola.agregarAlFinal({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

// Nueva atención que vamos a insertar
const revision = {
    fecha: "20/04",
    motivo: "Revisión general",
    veterinario: "Dra. Ríos",
    costo: 60000
};

const insercionCola = listaInsertarCola.insertarDespuesDe(
    buscarControlBorde,
    revision
);

console.log("¿Se pudo insertar?", insercionCola);
console.log("Historial:", listaInsertarCola.aArreglo());
console.log("Nueva cola:", listaInsertarCola.cola.dato);
console.log("Siguiente de la cola:", listaInsertarCola.cola.siguiente);
console.log("Tamaño:", listaInsertarCola.tamanio);

// Función para comprobar las referencias de la lista
function comprobarReferencias(nombre, lista, cabezaEsperada, colaEsperada, tamanioEsperado) {

    console.log("\nVerificando:", nombre);

    let cabezaCorrecta;
    let colaCorrecta;

    if (tamanioEsperado === 0) {
        cabezaCorrecta = lista.cabeza === null;
        colaCorrecta = lista.cola === null;
    } else {
        cabezaCorrecta = lista.cabeza !== null &&
            lista.cabeza.dato.motivo === cabezaEsperada;

        colaCorrecta = lista.cola !== null &&
            lista.cola.dato.motivo === colaEsperada &&
            lista.cola.siguiente === null;
    }

    console.log("Cabeza:", cabezaCorrecta ? "CORRECTA" : "ERROR");
    console.log("Cola:", colaCorrecta ? "CORRECTA" : "ERROR");
    console.log("Tamaño:", lista.tamanio === tamanioEsperado ? "CORRECTO" : "ERROR");

}
*/
// ==========================================
//semana 2: 4 minireto 


 // NUEVO MINIRETO: REGISTRO CLÍNICO

// Crear el registro clínico
const registroGeneral = new RegistroClinico();

// Crear u obtener el historial de Lola
const historialLolaClinico = registroGeneral.obtenerHistorial("Lola");

// Agregar una atención a Lola
historialLolaClinico.agregarAlFinal({
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

// Crear u obtener el historial de Toby
const historialTobyClinico = registroGeneral.obtenerHistorial("Toby");

// Agregar una atención a Toby
historialTobyClinico.agregarAlFinal({
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
});

// Crear u obtener el historial de Mía
const historialMiaClinico = registroGeneral.obtenerHistorial("Mía");
// Registrar primera atención de Mía
registroGeneral.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

// Registrar segunda atención de Mía
registroGeneral.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});

// Mostrar los historiales
console.log("HISTORIAL DE LOLA:");
console.log(historialLolaClinico.aArreglo());

console.log("HISTORIAL DE TOBY:");
console.log(historialTobyClinico.aArreglo());

console.log("HISTORIAL DE MÍA:");
console.log(historialMiaClinico.aArreglo());

// COMPARAR VERSIONES ITERATIVAS Y RECURSIVAS

console.log("\n========== COMPARACIÓN DE FUNCIONES ==========");

// Función iterativa para sumar los costos
function costoTotalIterativo(historial) {
    let total = 0;
    let actual = historial.cabeza;

    while (actual !== null) {
        total += actual.dato.costo;
        actual = actual.siguiente;
    }

    return total;
}

const mascotasPrueba = ["Lola", "Toby", "Mía"];

for (let i = 0; i < mascotasPrueba.length; i++) {

    const mascota = mascotasPrueba[i];

    // Obtener historial desde el registro general
    const historial = registroGeneral.obtenerHistorial(mascota);

    console.log("\nMascota:", mascota);

    // COMPARAR TAMAÑO
    const tamanioIterativo = historial.obtenerTamanio();
    const tamanioRecursivo = historial.tamanioRecursivo();

    console.log("\nTamaño iterativo:", tamanioIterativo);
    console.log("Tamaño recursivo:", tamanioRecursivo);
    console.log("¿Coinciden?", tamanioIterativo === tamanioRecursivo);

    // COMPARAR COSTOS
    const costoIterativo = costoTotalIterativo(historial);
    const costoRecursivo = historial.costoTotalRecursivo();

    console.log("\nCosto iterativo:", costoIterativo);
    console.log("Costo recursivo:", costoRecursivo);
    console.log("¿Coinciden?", costoIterativo === costoRecursivo);

    // COMPARAR BÚSQUEDAS
    const condicion = function(atencion) {
        return atencion.motivo !== undefined;
    };

    const busquedaIterativa = historial.buscar(condicion);
    const busquedaRecursiva = historial.buscarRecursivo(condicion);

    console.log("\nBúsqueda iterativa:", busquedaIterativa);
    console.log("Búsqueda recursiva:", busquedaRecursiva);

    console.log(
        "¿Coinciden?",
        JSON.stringify(busquedaIterativa) ===
        JSON.stringify(busquedaRecursiva)
    );
}

// ==========================================
// PRUEBA CON 100.000 ATENCIONES
// ==========================================

console.log("\nPRUEBA DE 100.000 ATENCIONES");

const listaGrande = new ListaEnlazada();

// Generar 100.000 atenciones
for (let i = 1; i <= 100000; i++) {

    listaGrande.agregarAlFinal({
        fecha: "01/01",
        motivo: "Atención generada " + i,
        veterinario: "Veterinario de prueba",
        costo: 1000
    });
}

console.log("Atenciones creadas:", listaGrande.obtenerTamanio());

// Ejecutar el método recursivo
console.log("\nEjecutando tamanioRecursivo...");

try {
    const resultado = listaGrande.tamanioRecursivo();

    console.log("Total contado:", resultado);

} catch (error) {
    console.log("La recursividad no pudo completar el recorrido.");
    console.log("Tipo de error:", error.name);
    console.log("Mensaje:", error.message);
}

// Comprobar que la lista sigue teniendo sus elementos
console.log("\nTamaño de la lista:", listaGrande.obtenerTamanio());