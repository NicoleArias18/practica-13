
import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Solicita un número inicial y uno final. Genera la serie numérica entre esos números. Usa 
//  condicionales para aplicar filtros: mostrar solo pares, solo impares, o solo múltiplos de un 
// número específico que el usuario proporcione. Usa ciclos para recorrer la serie. 

function pregunta(texto){
    return new Promise(resolve=>{
        rl.question(texto, (respuesta)=>resolve(respuesta))
    })
}

async function generarSerie() {
    let inicio = Number(await pregunta("Ingrese el numero inicial: "))
    let fin = Number(await pregunta("Ingrese el numero final: "))

    if (isNaN(inicio) || isNaN(fin)){
        console.log("Numero no valido")
        return generarSerie()
    }

    console.log("\n Seleccione un filtro:")
    console.log("1 - Solo pares")
    console.log("2 - Solo impares")
    console.log("3 - Solo multiplos de un numero especifico")

    let opcion = Number(await pregunta("Opcion: "))

    let multiplo = null
    if (opcion === 3){
        multiplo = Number(await pregunta("Ingrese el numero para los multiplos: "))
        if(isNaN(multiplo) || multiplo <= 0){
            console.log("Numero no valido")
            return generarSerie()
        }
    }

    console.log("\n === Serie generada ===")

    for (let i = inicio; i <= fin; i++){

        if(opcion === 1 && i % 2 === 0){
            console.log(i)
        }else if(opcion === 2 && i % 2 !== 0){
            console.log(i)
        }else if(opcion === 3 && i % multiplo === 0){
            console.log(i)
        }
    }
rl.close()
    
}

generarSerie()