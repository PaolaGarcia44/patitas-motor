
# PATITAS MOTOR V1.0

## 1. Descripción del proyecto

Patitas Motor es un sistema desarrollado en JavaScript para simular la gestión de una recepción veterinaria.

El proyecto permite organizar la atención de mascotas, administrar turnos, gestionar historiales clínicos, registrar servicios veterinarios y corregir errores mediante operaciones de deshacer y rehacer.

Su desarrollo utiliza estructuras de datos y algoritmos para resolver situaciones comunes dentro de una veterinaria.

## 2. Estructuras de datos implementadas

### Nodo
Es la unidad básica utilizada para construir estructuras enlazadas. Cada nodo almacena un dato y una referencia al siguiente nodo.

**Uso en Patitas:** permite conectar los elementos de las listas, colas y pilas.

### Lista enlazada
Permite almacenar y administrar elementos conectados mediante nodos.

**Uso en Patitas:**
- Almacenar los historiales clínicos de las mascotas.
- Agregar y eliminar registros.
- Buscar atenciones.
- Consultar los historiales en orden inverso.
- Calcular cantidades y costos mediante recursividad.

### Cola (FIFO)
Organiza los elementos según el orden en que ingresan: el primero en entrar es el primero en salir.

**Uso en Patitas:** administrar los turnos de atención de las mascotas, respetando la prioridad de las urgencias frente a las atenciones generales.

### Pila (LIFO)
Organiza los elementos de manera que el último en entrar es el primero en salir.

**Uso en Patitas:** implementar las operaciones de deshacer y rehacer para corregir registros de atención.

### Catálogo jerárquico
Organiza los servicios veterinarios mediante categorías y subcategorías.

**Uso en Patitas:**
- Consultar los servicios disponibles.
- Buscar servicios por nombre.
- Obtener la ruta de cada servicio dentro del catálogo.
- Calcular la profundidad de las categorías.
- Sumar precios y calcular paquetes con descuento.
- Filtrar servicios por rango de precios.

Se utilizan funciones recursivas para recorrer las diferentes categorías.

## 3. Funcionalidades principales

- Registro y organización de turnos.
- Atención de mascotas según el tipo de servicio.
- Cálculo de tiempos de espera promedio.
- Administración de historiales clínicos.
- Registro y corrección de atenciones.
- Operaciones de deshacer y rehacer.
- Consulta de servicios y precios.
- Cálculo de paquetes con descuentos.

## 4. Tecnologías utilizadas

- JavaScript.
- Node.js.
- Estructuras de datos.
- Algoritmos de búsqueda y recorrido.
- Recursividad.
- Módulos CommonJS (`require` y `module.exports`).

## 5. Cómo ejecutar el proyecto

Es necesario tener Node.js instalado.

### Ejecutar la demostración

Desde la carpeta principal del proyecto, ejecutar:

```bash
node demo.js
```

Este comando ejecuta la demostración general de Patitas Motor, incluyendo el catálogo de servicios, la simulación de atención, la corrección de errores y los historiales clínicos.

### Ejecutar las pruebas finales

Ejecutar el siguiente comando:

```bash
node pruebas/todo.js
```

Las pruebas verifican el funcionamiento de las estructuras Nodo, Cola, Pila y ListaEnlazada.

Cada prueba muestra:

- `OK`: cuando el comportamiento esperado se cumple.
- `FALLA`: cuando se presenta un resultado diferente al esperado.

Actualmente se cuenta con 19 pruebas que verifican casos normales y casos borde.

## 6. Estructura del proyecto

```text
patitas-motor/
│
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── Cola.js
│   │   ├── Pila.js
│   │   └── ListaEnlazada.js
│   │
│   ├── dominio/
│   │   ├── Recepcion.js
│   │   └── Editor.js
│   │
│   ├── catalogo.js
│   └── simulacion.js
│
├── pruebas/
│   └── todo.js
│
├── demo.js
└── README.md
```

## 7. Resultados

La demostración permite comprobar el funcionamiento de las estructuras de datos dentro de un escenario veterinario.

Las pruebas finales registran 19 resultados satisfactorios, sin fallas, para las estructuras verificadas.

## 8. Conclusión

Patitas Motor integra estructuras de datos, algoritmos y recursividad para resolver necesidades de organización y administración en una recepción veterinaria.

El proyecto permite aplicar conceptos de programación en un escenario práctico, facilitando la gestión de turnos, historiales clínicos, servicios y corrección de registros.




## 9. Tabla de estructuras y complejidades

| Estructura | Operación | Complejidad |
|---|---|---|
| Nodo | Crear un nodo | O(1) |
| Nodo | Conectar con otro nodo | O(1) |
| Cola | Encolar | O(1) |
| Cola | Desencolar | O(1) |
| Cola | Consultar el frente | O(1) |
| Cola | Consultar si está vacía | O(1) |
| Cola | Consultar tamaño | O(1) |
| Pila | Apilar | O(1) |
| Pila | Desapilar | O(1) |
| Pila | Consultar el tope | O(1) |
| Pila | Consultar si está vacía | O(1) |
| Pila | Consultar tamaño | O(1) |
| Lista enlazada | Agregar al inicio | O(1) |
| Lista enlazada | Agregar al final | O(1) |
| Lista enlazada | Recorrer | O(n) |
| Lista enlazada | Convertir a arreglo | O(n) |
| Lista enlazada | Buscar | O(n) |
| Lista enlazada | Insertar después de un elemento | O(n) |
| Lista enlazada | Eliminar por condición | O(n) |
| Lista enlazada | Contar recursivamente | O(n) |
| Lista enlazada | Sumar costos recursivamente | O(n) |
| Lista enlazada | Buscar recursivamente | O(n) |
| Lista enlazada | Imprimir al revés | O(n) |

**Nota:** O(1) representa tiempo constante y O(n) tiempo lineal, donde n es la cantidad de elementos.

Las operaciones de búsqueda, inserción y eliminación de la lista enlazada pueden necesitar recorrer sus nodos hasta encontrar el elemento correspondiente.
