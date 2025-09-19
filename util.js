/**
 * Calcula o imc dado o peso e a altura
 * @param {*} peso o peso da pessoa em kg, maior que zero (ex: 79.2)
 * @param {*} altura a altura da pessoa cm, maior que zero
 * @returns o indice de massa corporal ou null se o peso e altura for menos ou igual a zero
 */


//export function imc(peso, altura) {
    // return peso / altura ** 2
  //  if (peso > 0 && altura > 0) {
        //return peso / altura ** 2
        
        
   // } else {
        // return "Inválido"
       // return null

    //}
    
//}

export function imc(peso, altura) {
    if (typeof (peso) != "number"){
        throw "peso não é numerico"
        
        
        
    }
    if (typeof (altura) != "number") {
        throw "altura não é numerico"
        
        
    }
    if (peso <= 0) {
        throw "peso não é positivo"
        
    }
    if (altura <= 0) {
        throw "altura não é positivo"
        
        
    }
    return peso / altura ** 2
}
    