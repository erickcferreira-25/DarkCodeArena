// Peça ao usuário para digitar 3 números inteiros.
// O programa deverá mostrar:
// Qual é o maior número digitado.


const readline = require('readline-sync')

let numero1 = readline.questionInt("Digite o primeiro número inteiro:")
let numero2 = readline.questionInt("Digite o segundo número inteiro:")
let numero3 = readline.questionInt("Digite o terceiro número inteiro:")

if (numero1 > numero2 && numero1 > numero3) {
    console.log("O maior número digitado é: " + numero1)
} else if (numero2 > numero1 && numero2 > numero3) {
    console.log("O maior número digitado é: " + numero2)
} else if (numero3 > numero1 && numero3 > numero2) {
    console.log("O maior número digitado é: " + numero3)
} else {
    console.log("Há números iguais entre os digitados.")
}