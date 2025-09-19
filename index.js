import { imc } from "./util.js";

var altura = 1.92 
var peso = 79
var im = imc (peso, altura)
console.log(imc(60, 1.66))

if (im != null) {
    console.log(im.toFixed(2))
    
} else {
    console.error("peso ou altura inválidos")
}

console.log(im ? im.toFixed(2):'peso ou alt invalidos')


if (im > 0) {
    console.log(im.toFixed(2)); 
    
    
} else {
    switch (im) {
        case -1:
            console.log("peso não é numerico"); break;




            
    
        default:
            break;
    }
}




try {
    im = imc (peso,altura)
    console.log("O imc é " + im.toFixed(2))
    
} catch (e) {
    console.error("Aconteceu um problema:"  + e)
}