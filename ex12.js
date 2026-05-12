// Peça 10 números ao usuário.
// Ao final:
// Mostre quantos números positivos foram digitados.
const readline = require("readline-sync")
let contadorPositivos = 0;

for (let i = 1; i <= 10; i++) {
    let numero = readline.questionInt(`Digite o ${i}º número inteiro: `);
    if (numero > 0) {
        contadorPositivos++;
    }
}

console.log(`Quantidade de números positivos digitados: ${contadorPositivos}`);