# Patitas Motor

## Descripción

Patitas Motor es un proyecto desarrollado en JavaScript para organizar la recepción de una veterinaria. Permite registrar las mascotas que llegan, organizar sus turnos y guardar sus atenciones en un historial clínico.

## Funcionalidades

- Registrar la llegada de las mascotas.
- Dar prioridad a las urgencias sobre las consultas generales.
- Organizar los turnos mediante una cola.
- Calcular las horas de atención y los tiempos de espera.
- Obtener el promedio de espera de urgencias y consultas generales.
- Guardar las atenciones en el historial clínico de cada mascota.
- Deshacer y rehacer cambios usando pilas.
- Corregir registros realizados en la mascota equivocada.
- Validar que no se intente llamar a una mascota cuando la sala está vacía.
- Mostrar un reporte final con los turnos y los historiales actualizados.

## Estructuras utilizadas

| Estructura | Principio | Función |
|---|---|---|
| Nodo | Enlace | Conecta los elementos. |
| Lista enlazada | Secuencial | Guarda los historiales clínicos. |
| Cola | FIFO | Organiza las mascotas que esperan. |
| Pila | LIFO | Permite deshacer y rehacer acciones. |

## Cómo ejecutar el proyecto

Se necesita tener Node.js instalado.

1. Abrir la terminal en la carpeta del proyecto.
2. Ejecutar la simulación con el siguiente comando:

```bash
node src/simulacion.js
```

## ¿Qué muestra la simulación?

Al ejecutar el programa se puede observar:

- El orden en que son atendidas las mascotas.
- La hora de llegada y de atención.
- Los minutos de espera de cada mascota.
- El promedio de espera según el tipo de atención.
- Los historiales clínicos actualizados.
- Una prueba de corrección de un registro equivocado.
- La validación cuando no hay mascotas esperando.

## Estructura del proyecto

```text
patitas-motor/
│
├── src/
│   ├── dominio/
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── RegistroClinico.js
│   │
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   │
│   └── simulacion.js
│
├── README.md
└── RENDIMIENTO.md
```

## Lo aprendido

Durante el desarrollo aprendí a trabajar con estructuras de datos como listas enlazadas, colas y pilas. También practiqué cómo organizar turnos, calcular tiempos de espera, guardar información y corregir errores sin tener que modificar los registros manualmente.

Fue un ejercicio para entender cómo se pueden aplicar las estructuras de datos en una situación real, como la recepción de una veterinaria.