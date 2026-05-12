// Um vendedor recebe 5% de comissão sobre suas vendas.
// Peça:
// Valor total vendido
// Mostre:
// Valor da comissão
const readline = require('readline-sync');
const valorVendas = readline.questionFloat('Digite o valor total vendido: R$ ');

const comissao = valorVendas * 0.05;

console.log(`O valor da comissão é: R$ ${comissao}`)
