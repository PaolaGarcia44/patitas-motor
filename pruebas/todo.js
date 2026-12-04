/* // Prueba de la pila
const Pila = require("../src/estructuras/Pila");
const Editor = require("../src/dominio/Editor");

const pila = new Pila();
const editor = new Editor();

pila.apilar("Registrar atención");
pila.apilar("Eliminar atención");
pila.apilar("Actualizar historial");

console.log("Tope:", pila.verTope());
console.log("Tamaño:", pila.tamanio());
console.log("Desapilar:", pila.desapilar());
console.log("Nuevo tope:", pila.verTope());
console.log("¿Está vacía?", pila.estaVacia());

console.log("Agregar A");
editor.agregar("Toby", "A");

console.log("Agregar B");
editor.agregar("Toby", "B");

console.log("Eliminar A");
editor.eliminar("Toby", function(atencion) {
    return atencion === "A";
});

console.log("Deshacer");
editor.deshacer();

console.log("Deshacer");
editor.deshacer();

console.log("Rehacer");
editor.rehacer();

console.log("Agregar C");
editor.agregar("Toby", "C");

console.log("Último rehacer");
console.log(editor.rehacer()); */




const assert = require("assert");

const Nodo = require("../src/estructuras/Nodo");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

// Mostrar si cada prueba pasa o falla
function prueba(nombre, funcion) {
    try {
        funcion();
        console.log("OK:", nombre);
    } catch (error) {
        console.log("FALLA:", nombre);
        console.log("  Motivo:", error.message);
    }
}

console.log("\n================================");
console.log("PRUEBAS FINALES - PATITAS MOTOR");
console.log("================================\n");

// ====================================
// 1. PRUEBAS DE NODO
// ====================================

console.log("1. ESTRUCTURA NODO");

prueba("Crear un nodo con un dato", function() {
    const nodo = new Nodo("Toby");

    assert.strictEqual(nodo.dato, "Toby");
    assert.strictEqual(nodo.siguiente, null);
});

prueba("Conectar dos nodos", function() {
    const primero = new Nodo("Toby");
    const segundo = new Nodo("Luna");

    primero.siguiente = segundo;

    assert.strictEqual(primero.siguiente.dato, "Luna");
});


// ====================================
// 2. PRUEBAS DE COLA
// ====================================

console.log("\n2. ESTRUCTURA COLA");

prueba("Desencolar una cola vacía", function() {
    const cola = new Cola();

    assert.strictEqual(cola.desencolar(), null);
    assert.strictEqual(cola.verFrente(), null);
    assert.strictEqual(cola.estaVacia(), true);
});

prueba("Encolar y desencolar en orden FIFO", function() {
    const cola = new Cola();

    cola.encolar("Toby");
    cola.encolar("Luna");

    assert.strictEqual(cola.verFrente(), "Toby");
    assert.strictEqual(cola.tamanio(), 2);
    assert.strictEqual(cola.desencolar(), "Toby");
    assert.strictEqual(cola.desencolar(), "Luna");
    assert.strictEqual(cola.estaVacia(), true);
});

prueba("La cola queda vacía después de retirar el último elemento", function() {
    const cola = new Cola();

    cola.encolar("Kira");
    cola.desencolar();

    assert.strictEqual(cola.frente, null);
    assert.strictEqual(cola.final, null);
    assert.strictEqual(cola.tamanio(), 0);
});


// ====================================
// 3. PRUEBAS DE PILA
// ====================================

console.log("\n3. ESTRUCTURA PILA");

prueba("Desapilar una pila vacía", function() {
    const pila = new Pila();

    assert.strictEqual(pila.desapilar(), null);
    assert.strictEqual(pila.verTope(), null);
    assert.strictEqual(pila.estaVacia(), true);
});

prueba("Apilar y desapilar en orden LIFO", function() {
    const pila = new Pila();

    pila.apilar("Toby");
    pila.apilar("Luna");

    assert.strictEqual(pila.verTope(), "Luna");
    assert.strictEqual(pila.tamanio(), 2);
    assert.strictEqual(pila.desapilar(), "Luna");
    assert.strictEqual(pila.desapilar(), "Toby");
    assert.strictEqual(pila.estaVacia(), true);
});

prueba("La pila queda vacía después de retirar el último elemento", function() {
    const pila = new Pila();

    pila.apilar("Max");
    pila.desapilar();

    assert.strictEqual(pila.tope, null);
    assert.strictEqual(pila.tamanio(), 0);
});


// ====================================
// 4. PRUEBAS DE LISTA ENLAZADA
// ====================================

console.log("\n4. ESTRUCTURA LISTA ENLAZADA");

prueba("Consultar una lista vacía", function() {
    const lista = new ListaEnlazada();

    assert.strictEqual(lista.estaVacia(), true);
    assert.strictEqual(lista.obtenerTamanio(), 0);
    assert.deepStrictEqual(lista.aArreglo(), []);
    assert.strictEqual(lista.buscar(function(dato) {
        return dato === "Toby";
    }), null);
});

prueba("Agregar elementos al inicio y al final", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Luna");
    lista.agregarAlInicio("Toby");

    assert.deepStrictEqual(lista.aArreglo(), ["Toby", "Luna"]);
    assert.strictEqual(lista.obtenerTamanio(), 2);
});

prueba("Recorrer la lista", function() {
    const lista = new ListaEnlazada();
    const resultado = [];

    lista.agregarAlFinal("Toby");
    lista.agregarAlFinal("Luna");

    lista.recorrer(function(dato) {
        resultado.push(dato);
    });

    assert.deepStrictEqual(resultado, ["Toby", "Luna"]);
});

prueba("Buscar un elemento existente", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Toby");
    lista.agregarAlFinal("Luna");

    const resultado = lista.buscar(function(dato) {
        return dato === "Luna";
    });

    assert.strictEqual(resultado, "Luna");
});

prueba("Buscar un elemento inexistente", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Toby");

    const resultado = lista.buscar(function(dato) {
        return dato === "Rocky";
    });

    assert.strictEqual(resultado, null);
});

prueba("Insertar después de un elemento", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Toby");
    lista.agregarAlFinal("Luna");

    const insertado = lista.insertarDespuesDe(function(dato) {
        return dato === "Toby";
    }, "Kira");

    assert.strictEqual(insertado, true);
    assert.deepStrictEqual(lista.aArreglo(), ["Toby", "Kira", "Luna"]);
});

prueba("No insertar si el elemento buscado no existe", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Toby");

    const insertado = lista.insertarDespuesDe(function(dato) {
        return dato === "Rocky";
    }, "Kira");

    assert.strictEqual(insertado, false);
    assert.strictEqual(lista.obtenerTamanio(), 1);
});

prueba("Eliminar un elemento existente", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Toby");
    lista.agregarAlFinal("Luna");

    const eliminado = lista.eliminar(function(dato) {
        return dato === "Toby";
    });

    assert.strictEqual(eliminado, "Toby");
    assert.deepStrictEqual(lista.aArreglo(), ["Luna"]);
});

prueba("Eliminar un elemento inexistente", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Toby");

    const eliminado = lista.eliminar(function(dato) {
        return dato === "Rocky";
    });

    assert.strictEqual(eliminado, null);
    assert.strictEqual(lista.obtenerTamanio(), 1);
});

prueba("Contar elementos con recursividad", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Toby");
    lista.agregarAlFinal("Luna");
    lista.agregarAlFinal("Kira");

    assert.strictEqual(lista.tamanioRecursivo(), 3);
});

prueba("Contar una lista vacía con recursividad", function() {
    const lista = new ListaEnlazada();

    assert.strictEqual(lista.tamanioRecursivo(), 0);
});

prueba("Sumar costos con recursividad", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal({ costo: 50000 });
    lista.agregarAlFinal({ costo: 30000 });

    assert.strictEqual(lista.costoTotalRecursivo(), 80000);
});

prueba("Buscar un elemento con recursividad", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Toby");
    lista.agregarAlFinal("Luna");

    const resultado = lista.buscarRecursivo(function(dato) {
        return dato === "Luna";
    });

    assert.strictEqual(resultado, "Luna");
});

prueba("Buscar con recursividad en una lista vacía", function() {
    const lista = new ListaEnlazada();

    assert.strictEqual(lista.buscarRecursivo(function(dato) {
        return dato === "Toby";
    }), null);
});

prueba("Eliminar el último elemento y actualizar la cola", function() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal("Toby");
    lista.agregarAlFinal("Luna");

    lista.eliminar(function(dato) {
        return dato === "Luna";
    });

    assert.strictEqual(lista.cola.dato, "Toby");
    assert.strictEqual(lista.obtenerTamanio(), 1);
});


// ====================================
// FIN DE LAS PRUEBAS
// ====================================

console.log("\n================================");
console.log("FIN DE LAS PRUEBAS FINALES");
console.log("================================");
