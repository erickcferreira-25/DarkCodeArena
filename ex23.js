// Leia:
// Quantidade de homens
// Quantidade de mulheres
// Mostre:
// Percentual de homens
// Percentual de mulheres

const readline = require('readline-sync')
const quantidadeHomens = readline.questionInt('Digite a quantidade de homens: ')
const quantidadeMulheres = readline.questionInt('Digite a quantidade de mulheres: ')

const totalPessoas = quantidadeHomens + quantidadeMulheres

const percentualHomens = (quantidadeHomens / totalPessoas) * 100
const percentualMulheres = (quantidadeMulheres / totalPessoas) * 100

console.log(`Percentual de homens: ${percentualHomens}%`)
console.log(`Percentual de mulheres: ${percentualMulheres}%`)    