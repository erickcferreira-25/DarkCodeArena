
const readline = require('readline-sync');
const valorCompra = readline.questionFloat('Digite o valor da compra: R$ ');

let percentualDesconto = 0;

if (valorCompra > 500) {
  percentualDesconto = 20;
} else if (valorCompra >= 200 && valorCompra <= 500) {
  percentualDesconto = 10;
}

const valorDesconto = (valorCompra * percentualDesconto) / 100;
const valorFinal = valorCompra - valorDesconto;

console.log(`Valor original: R$ ${valorCompra}`);
console.log(`Percentual de desconto: ${percentualDesconto}%`);
console.log(`Valor final da compra: R$ ${valorFinal}`);