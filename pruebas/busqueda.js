const {
    catalogo,
    buscarServicio,
    rutaDeServicio,
    sumarPrecios,
    precioPaquete,
    serviciosEnRango
} = require("../src/dominio/catalogo");

const assert = require("node:assert/strict");

console.log("=== BÚSQUEDA DE SERVICIOS ===");

console.log(buscarServicio(catalogo, "Consulta general"));
console.log(buscarServicio(catalogo, "Gata"));
console.log(buscarServicio(catalogo, "Peluquería"));

assert.equal(
    buscarServicio(catalogo, "Consulta general").precio,
    60000
);

assert.equal(
    buscarServicio(catalogo, "Gata").precio,
    280000
);

assert.equal(
    buscarServicio(catalogo, "Peluquería"),
    null
);

console.log("\n=== RUTAS ===");

console.log(rutaDeServicio(catalogo, "Consulta general"));
console.log(rutaDeServicio(catalogo, "Gata"));
console.log(rutaDeServicio(catalogo, "Peluquería"));

assert.deepEqual(
    rutaDeServicio(catalogo, "Gata"),
    ["Patitas", "Cirugías", "Esterilización", "Gata"]
);

assert.deepEqual(
    rutaDeServicio(catalogo, "Consulta general"),
    ["Patitas", "Consultas", "Consulta general"]
);

assert.equal(
    rutaDeServicio(catalogo, "Peluquería"),
    null
);

console.log("\n=== PAQUETES ===");

const cirugias = catalogo.subcategorias[1];

console.log("Precio original:", sumarPrecios(cirugias));
console.log("Precio con descuento:", precioPaquete(cirugias));

assert.equal(precioPaquete(cirugias), 702000);

console.log("\n=== SERVICIOS ENTRE $80000 Y $150000 ===");

const resultado = serviciosEnRango(catalogo, 80000, 150000);

for (const servicio of resultado) {
    console.log(servicio.nombre, "$" + servicio.precio);
}

assert.equal(resultado.length, 5);

// Categoría vacía

const vacia = {
    nombre: "Vacía",
    servicios: [],
    subcategorias: []
};

assert.equal(buscarServicio(vacia, "Gata"), null);
assert.equal(rutaDeServicio(vacia, "Gata"), null);
assert.equal(precioPaquete(vacia), 0);
assert.deepEqual(serviciosEnRango(vacia, 0, 100000), []);

// Pruebas adicionales

assert.equal(
    precioPaquete(catalogo.subcategorias[2]),
    117000
);

assert.equal(
    precioPaquete(cirugias.subcategorias[0]),
    567000
);

assert.deepEqual(
    serviciosEnRango(catalogo, 60000, 60000),
    [{ nombre: "Consulta general", precio: 60000 }]
);

assert.deepEqual(
    serviciosEnRango(catalogo, 280000, 280000),
    [{ nombre: "Gata", precio: 280000 }]
);

assert.deepEqual(
    serviciosEnRango(catalogo, 1, 100),
    []
);

console.log("\nTodas las pruebas fueron correctas");