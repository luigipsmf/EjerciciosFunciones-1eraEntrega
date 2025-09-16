console.log("Calculadora probando")
let menu=parseInt(prompt("Ingrese el número: \n 1 para suma, \n 2 para resta, \n 3 multiplicación, \n 4 división."))

function MostrarResultado(Resultado){
    alert("El resultado es: "+Resultado)
}

const SumarDatos= (a, b) => a+b
const RestarDatos= (a, b) => a-b
const MultiplicarDatos= (a, b) => a*b
const DividirDatos= (a, b) => a/b

// function SolicitarDatos (){
//     return parseInt(prompt("Ingrese un número"))
// }

// while (menu!==5) {
//     switch(menu){
//         case 1:
//             MostrarResultado(SumarDatos(SolicitarDatos(),SolicitarDatos()))
//             break

//         case 2:
//             MostrarResultado(RestarDatos(SolicitarDatos(),SolicitarDatos()))
//             break

//         case 3:
//             MostrarResultado(MultiplicarDatos(SolicitarDatos(),SolicitarDatos()))
//             break

//         case 4:
//             MostrarResultado(DividirDatos(SolicitarDatos(),SolicitarDatos()))
//             break
        
//         default:
//             alert("Opción inválida")
//             break
//     }
//     menu=parseInt(prompt("Ingrese el número: \n 1 para suma, \n 2 para resta, \n 3 multiplicación, \n 4 división, \n 5 Finalizar"))
// }

let Dato1,Dato2
function SolicitarDatos (){
    Dato1=parseInt(prompt("Ingrese un número"))
    Dato2=parseInt(prompt("Ingrese un número"))
}

while (menu!==5) {
    switch(menu){
        case 1:
            SolicitarDatos()
            MostrarResultado(SumarDatos(Dato1,Dato2))
            break

        case 2:
            SolicitarDatos()
            MostrarResultado(RestarDatos(Dato1,Dato2))
            break

        case 3:
            SolicitarDatos()
            MostrarResultado(MultiplicarDatos(Dato1,Dato2))
            break

        case 4:
            SolicitarDatos()
            MostrarResultado(DividirDatos(Dato1,Dato2))
            break
        
        default:
            alert("Opción inválida")
            break
    }
    menu=parseInt(prompt("Ingrese el número: \n 1 para suma, \n 2 para resta, \n 3 multiplicación, \n 4 división, \n 5 Finalizar"))
    
}