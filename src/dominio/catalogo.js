const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: [
                        {
                            nombre: "Oftalmología",
                            servicios: [
                                { nombre: "Examen ocular", precio: 95000 }
                            ],
                            subcategorias: []
                        }
                    ]
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

// Contar todos los servicios del catálogo
function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (let i = 0; i < categoria.subcategorias.length; i++) {
        total += contarServicios(categoria.subcategorias[i]);
    }

    return total;
}

// Mostrar el catálogo completo
function listarCatalogo(categoria, nivel) {
    let sangria = "";

    // Crear espacios según el nivel
    for (let i = 0; i < nivel; i++) {
        sangria += "  ";
    }

    // Mostrar el nombre de la categoría
    console.log(sangria + categoria.nombre);

    // Mostrar los servicios y sus precios
    for (let i = 0; i < categoria.servicios.length; i++) {
        const servicio = categoria.servicios[i];

        console.log(
            sangria + "  - " + servicio.nombre + ": $" + servicio.precio
        );
    }

    // Recorrer las subcategorías
    for (let i = 0; i < categoria.subcategorias.length; i++) {
        listarCatalogo(categoria.subcategorias[i], nivel + 1);
    }
}
// Calcular la profundidad del catálogo
function profundidad(categoria) {
    // Caso base
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let mayor = 0;

    // Revisar la profundidad de cada subcategoría
    for (let i = 0; i < categoria.subcategorias.length; i++) {
        let nivel = profundidad(categoria.subcategorias[i]);

        if (nivel > mayor) {
            mayor = nivel;
        }
    }

    // Devolver el nivel mayor más la categoría actual
    return mayor + 1;
}

// Probar la función
console.log("Total de servicios:", contarServicios(catalogo));

console.log("\nCATÁLOGO COMPLETO:");
listarCatalogo(catalogo, 0);

console.log("\nPROFUNDIDAD DEL CATÁLOGO:");
console.log(profundidad(catalogo));
module.exports = catalogo;