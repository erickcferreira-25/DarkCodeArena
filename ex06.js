const readline = require("readline-sync")
let numero = readline.questionInt("Digite um número inteiro:")

for (i = 1; i <= numero; i++){
    console.log(i + " x " + numero + " = " + (i * numero));
}