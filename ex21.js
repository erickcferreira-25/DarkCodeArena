// Uma empresa deseja vender um produto com 35% de lucro.
// Peça:
// Custo do produto
// Mostre:
// Preço de venda
const readline = require('readline-sync')
const custoProduto = readline.questionFloat('Digite o custo do produto: R$ ')

const lucro = custoProduto * 0.35
const precoVenda = custoProduto + lucro

console.log(`Preço de venda: R$ ${precoVenda}`)