
const readline = require ("readline-sync")
let peso = readline.questionFloat("Digite sue peso ")
let altura = readline.questionFloat("Digite sua altura ")
let imc = peso / (altura * altura)

if (imc < 18.5){
    console.log("Abaixo do peso")
} else if (imc < 25) {
    console.log("Peso normal")
} else if (imc < 30) {
    console.log("Sobrepeso")
} else {
    console.log("Obesidade")
}