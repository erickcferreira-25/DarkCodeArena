
const readline = require('readline-sync')
const valorConta = readline.questionFloat('Digite o valor da conta: R$ ')

const gorjeta = valorConta * 0.10
const valorTotal = valorConta + gorjeta

console.log(`Valor da conta: R$ ${valorConta}`)
console.log(`Gorjeta (10%): R$ ${gorjeta}`)
console.log(`Valor total a pagar: R$ ${valorTotal}`)  