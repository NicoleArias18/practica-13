
import readline from 'readline'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// . Validador de calificaciones con rangos 
// Solicita el número de estudiantes. Para cada estudiante, pide su nombre y calificación. 
// Valida que la calificación esté entre 0 y 100. Usa condicionales para clasificar: Excelente 
// (90-100), Bueno (80-89), Satisfactorio (70-79), Necesita mejorar (menor a 70). Al final, 
// muestra cuántos estudiantes están en cada categoría usando ciclos. 

function rangosCalificaciones(){
    rl.question("Ingrese el numero de estudiantes: ",(numEstudiantes)=>{
        let total = Number(numEstudiantes)

        if(isNaN(total) || total <= 0){
            console.log("Numero no valido")
            return rangosCalificaciones()
        }

        let contador = 0
        let excelente = 0
        let bueno = 0
        let satisfactorio = 0
        let necesitaMejorar = 0

        function Datos(){
            if (contador === total){
                console.log("\n=== Resultado ===")
                console.log("Excelente:", excelente )
                console.log("Bueno:", bueno )
                console.log("Satisfactorio:", satisfactorio )
                console.log("Necesita Mejorar:", necesitaMejorar )
                return rl.close()
            }

            rl.question("\n Ingrese su nombre: ", (nombre)=>{
                rl.question("Ingrese su calificacion (0 -- 100)",(calificacion)=>{
                    let nota = Number(calificacion)
                    
                    if(isNaN(nota) || nota < 0 || nota > 100){
                        console.log("Nota no valida. Vuelve a intentarlo")
                        return Datos()
                    }


                    if(nota >= 90){
                        console.log("Excelente")
                        excelente++

                    }else if(nota >= 80){
                        console.log("Bueno")
                        bueno++
                    }else if(nota >= 70){
                        console.log("Satisfactorio")
                        satisfactorio++
                    }else{
                        console.log("Necesita mejorar")
                        necesitaMejorar++
                    }

                    contador++
                    Datos()
                })
            })
        }
          Datos()
    })
}

rangosCalificaciones()

