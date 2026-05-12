
const readline = require('readline-sync')
const valorCompra = readline.questionFloat('Digite o valor da compra: R$ ')

const cashback = valorCompra * 0.08

console.log(`Valor do cashback: R$ ${cashback}`)