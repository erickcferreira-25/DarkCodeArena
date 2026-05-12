// Um produto possui imposto de 18%.
// Peça:
// Valor do produto
// Mostre:
// Valor do imposto
// Valor total
const readline = require('readline-sync')
const valorProduto = readline.questionFloat('Digite o valor do produto: R$ ')

const imposto = valorProduto * 0.18
const valorTotal = valorProduto + imposto

console.log(`Valor do imposto: R$ ${imposto}`)
console.log(`Valor total: R$ ${valorTotal}`)