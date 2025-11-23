import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Crea un programa que simule un inventario de tienda. El usuario define productos (nombre 
// y cantidad). Usa un ciclo do-while para permitir múltiples operaciones: agregar producto, 
// vender producto, mostrar inventario. Valida que la cantidad de venta sea válida usando 
// condicionales. Termina cuando el usuario seleccione "salir".



let inventario = {}; // Objeto para guardar productos



function preguntar(texto) {
    return new Promise(resolve => {
        rl.question(texto, respuesta => resolve(respuesta));
    });
}

function agregarProducto(nombre, cantidad) {
    cantidad = Number(cantidad);

    if (cantidad <= 0 || isNaN(cantidad)) {
        console.log("cantidad no valida");
        return;
    }

    if (inventario[nombre]) {
        inventario[nombre] += cantidad;
    } else {
        inventario[nombre] = cantidad;
    }
    console.log(`Producto agregado: ${nombre} (${cantidad})`);
}

function venderProducto(nombre, cantidad) {
    cantidad = Number(cantidad);

    if (!inventario[nombre]) {
        console.log("El producto no existe en el inventario.");
        return
    }

    if (cantidad <= 0 || isNaN(cantidad)) {
        console.log("Cantidad no valida")
        return
    }

    if (cantidad > inventario[nombre]) {
        console.log("No hay suficiente cantidad para vender")
        return
    }

    inventario[nombre] -= cantidad;
    console.log(`Venta realizada: ${nombre} (-${cantidad})`);
}

function mostrarInventario() {
    console.log("\n=== Inventario Actual ===");
    if (Object.keys(inventario).length === 0) {
        console.log("Inventario vacío.");
    } else {
        for (let prod in inventario) {
            console.log(`${prod}: ${inventario[prod]}`);
        }
    }
    console.log("--------------------------\n");
}



async function menu() {
    let opcion;

    do {console.log(`=== MENÚ DE INVENTARIO ===
               1. Agregar producto
               2. Vender producto
               3. Mostrar inventario
               4. Salir
        `);

        opcion = await preguntar("Elige una opción: ");

        switch (opcion) {
            case "1":
                const nombre1 = await preguntar("Nombre del producto: ")
                const cant1 = await preguntar("Cantidad: ")
                agregarProducto(nombre1, cant1)
                break

            case "2":
                const nombreV = await preguntar("Producto a vender: ")
                const cantV = await preguntar("Cantidad a vender: ")
                venderProducto(nombreV, cantV);
                break

            case "3":
                mostrarInventario();
                break;

            case "4":
                console.log("Chau");
                break;

            default:
                console.log("Opción no válida.");
        }

    } while (opcion !== "4");

    rl.close();
}

menu();
