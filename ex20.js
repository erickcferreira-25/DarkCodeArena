// Leia um salário:
// Até R$ 2000 → aumento de 10%
// Acima de R$ 2000 → aumento de 5%
// Mostre:
// Novo salário
const readline = require('readline-sync')
const salario = readline.questionFloat('Digite o salário: R$ ')

let percentualAumento = 0

if (salario <= 2000) {
  percentualAumento = 10
} else {
  percentualAumento = 5
}

const valorAumento = (salario * percentualAumento) / 100
const novoSalario = salario + valorAumento

console.log(`Novo salário: R$ ${novoSalario}`)