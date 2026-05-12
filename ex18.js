// Um vendedor atingiu uma porcentagem da meta.
// Peça:
// Valor da meta
// Valor vendido
// Informe:
// Quantos % da meta foram atingidos.
const readline = require('readline-sync')
const valorMeta = readline.questionFloat('Digite o valor da meta: R$ ')
const valorVendido = readline.questionFloat('Digite o valor vendido: R$ ')

const percentualAtingido = (valorVendido / valorMeta) * 100

console.log(`Percentual da meta atingida: ${percentualAtingido}%`)