// Prueba de la pila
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
console.log(editor.rehacer());