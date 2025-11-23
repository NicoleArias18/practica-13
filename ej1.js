import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Crea un programa que solicite una lista de productos y sus precios. El usuario ingresa 
// cuántos productos desea. Luego, solicita un producto específico para buscar. Si el 
// producto existe, muestra su precio. Si no, permite reintentar hasta 3 veces. Usa ciclos para 
// ingresar datos y condicionales para validar.

let productos= []
let precios = []

function preguntarProducto(pregunta, callback){
    rl.question(pregunta, (respuesta)=> callback(respuesta))
}

function Ingresarproductos(total, contador = 0){
    
    if(contador === total){
        return buscarProducto(3)
    }

    preguntarProducto(`Ingrese el nombre del producto ${contador + 1}: `, (nombreProducto)=>{
        preguntarProducto(`Ingrese el precio de ${nombreProducto}: `, (precioProducto)=>{

            let precio = Number(precioProducto)

            if(isNaN(precio) || precio < 0){
                console.log("Precio no valido, vuelve a intentarlo \n")
                return Ingresarproductos(total, contador)
            }

            productos.push(nombreProducto.toLowerCase())
            precios.push(precio)

            Ingresarproductos(total, contador + 1)
        })
    })
}

function buscarProducto(intentos){
    if (intentos === 0){
        console.log("Ya no hay mas intentos")
        return rl.close()
    }

    preguntarProducto("\n Ingrese el producto que desea buscar: ", (buscar)=>{
        let nombreProducto = buscar.toLowerCase()
        let indice = productos.indexOf(nombreProducto)

        if (indice !== -1){
            console.log(`El precio de ${buscar} es: $${precios[indice]}`)
            return rl.close()
        }else{
            console.log(`Producto no encontrado. Intentos: ${intentos - 1}`)
            buscarProducto(intentos - 1)
        }
    })
}

function iniciarPrograma(){
    preguntarProducto("Cuantos productos desea ingresar? ", (num)=>{
        let total = Number(num)
        if(isNaN(total) || total <= 0){
            console.log("Numero no valido")
            return iniciarPrograma()
        }
        Ingresarproductos(total)
    })
}

iniciarPrograma()