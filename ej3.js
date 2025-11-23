import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// El programa solicita votaciones para tres candidatos (A, B, C). Valida que cada voto sea 
// válido (solo A, B o C). Usa un ciclo para capturar votos hasta que el usuario escriba "fin". 
// Cuenta los votos de cada candidato y determina el ganador usando condicionales. 

let candidatoA = 0
let candidatoB = 0
let candidatoC = 0

function preguntarVoto(){
    rl.question("Ingrese su voto (A, B, C) o escribe 'fin' para terminar: ", (voto)=>{

        let v = voto.toLowerCase()

        if (v === "fin"){
            return resultados()
        }

        if (v === "a"){
            candidatoA++
            console.log("Voto registrado para candidato A \n")
        }else if(v === "b"){
            candidatoB++
            console.log("Voto registrado para candidato B \n")
        }else if(v === "c"){
            candidatoC++
            console.log("Voto registrado para candidato C \n")
        }else{
            console.log("Voto no valido. Debe ser A, B o C. \n")
        }

        preguntarVoto()

    })
}

function resultados(){
    console.log("\n === Resultados ===")
    console.log("A:", candidatoA)
    console.log("B:", candidatoB)
    console.log("C:", candidatoC)

    if(candidatoA > candidatoB && candidatoA > candidatoC){
        console.log("\n El ganador es el candidato A")

    }else if(candidatoB > candidatoA && candidatoB > candidatoC){
          console.log("\n El ganador es el candidato B")

    }else if(candidatoC > candidatoB && candidatoC > candidatoA){
          console.log("\n El ganador es el candidato C")
    }else{
        console.log("\n Empate")
    }

    rl.close()
}

preguntarVoto()