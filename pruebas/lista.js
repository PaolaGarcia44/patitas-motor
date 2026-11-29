const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function verificarEstado(nombre, lista, datoCabeza, datoCola, tamanio) {
    console.log("\n" + nombre);

    let cabezaCorrecta;
    let colaCorrecta;

    if (tamanio === 0) {
        cabezaCorrecta = lista.cabeza === null;
        colaCorrecta = lista.cola === null;
    } else {
        cabezaCorrecta = lista.cabeza !== null &&
            lista.cabeza.dato === datoCabeza;

        colaCorrecta = lista.cola !== null &&
            lista.cola.dato === datoCola &&
            lista.cola.siguiente === null;
    }

    console.log("Cabeza:", cabezaCorrecta ? "CORRECTA" : "ERROR");
    console.log("Cola:", colaCorrecta ? "CORRECTA" : "ERROR");
    console.log("Tamaño:", lista.tamanio === tamanio ? "CORRECTO" : "ERROR");

    if (tamanio === 1) {
        console.log(
            "Cabeza y cola apuntan al mismo nodo:",
            lista.cabeza === lista.cola ? "CORRECTO" : "ERROR"
        );
    }
}


// =====================================
// CASO 1: AGREGAR AL FINAL EN LISTA VACÍA
// =====================================

const lista1 = new ListaEnlazada();

const atencion1 = { motivo: "Vacunación" };

lista1.agregarAlFinal(atencion1);

verificarEstado(
    "CASO 1: Agregar al final en lista vacía",
    lista1,
    atencion1,
    atencion1,
    1
);


// =====================================
// CASO 2: AGREGAR AL INICIO EN LISTA VACÍA
// =====================================

const lista2 = new ListaEnlazada();

const atencion2 = { motivo: "Primera consulta" };

lista2.agregarAlInicio(atencion2);

verificarEstado(
    "CASO 2: Agregar al inicio en lista vacía",
    lista2,
    atencion2,
    atencion2,
    1
);


// =====================================
// CASO 3: AGREGAR AL FINAL CON UN NODO
// =====================================

const lista3 = new ListaEnlazada();

const primera3 = { motivo: "Vacunación" };
const nueva3 = { motivo: "Control de peso" };

lista3.agregarAlFinal(primera3);
lista3.agregarAlFinal(nueva3);

verificarEstado(
    "CASO 3: Agregar al final con un nodo inicial",
    lista3,
    primera3,
    nueva3,
    2
);


// =====================================
// CASO 4: AGREGAR AL INICIO CON UN NODO
// =====================================

const lista4 = new ListaEnlazada();

const primera4 = { motivo: "Vacunación" };
const nueva4 = { motivo: "Primera consulta" };

lista4.agregarAlFinal(primera4);
lista4.agregarAlInicio(nueva4);

verificarEstado(
    "CASO 4: Agregar al inicio con un nodo inicial",
    lista4,
    nueva4,
    primera4,
    2
);


// =====================================
// CASO 5: AGREGAR AL FINAL CON VARIOS NODOS
// =====================================

const lista5 = new ListaEnlazada();

const a5 = { motivo: "Vacunación" };
const b5 = { motivo: "Control de peso" };
const c5 = { motivo: "Limpieza dental" };
const d5 = { motivo: "Consulta general" };

lista5.agregarAlFinal(a5);
lista5.agregarAlFinal(b5);
lista5.agregarAlFinal(c5);
lista5.agregarAlFinal(d5);

verificarEstado(
    "CASO 5: Agregar al final con varios nodos",
    lista5,
    a5,
    d5,
    4
);


// =====================================
// CASO 6: AGREGAR AL INICIO CON VARIOS NODOS
// =====================================

const lista6 = new ListaEnlazada();

const a6 = { motivo: "Vacunación" };
const b6 = { motivo: "Control de peso" };
const c6 = { motivo: "Limpieza dental" };
const nuevo6 = { motivo: "Primera consulta" };

lista6.agregarAlFinal(a6);
lista6.agregarAlFinal(b6);
lista6.agregarAlFinal(c6);

lista6.agregarAlInicio(nuevo6);

verificarEstado(
    "CASO 6: Agregar al inicio con varios nodos",
    lista6,
    nuevo6,
    c6,
    4
);