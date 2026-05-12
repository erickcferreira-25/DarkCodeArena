
const readline = require('readline-sync');

const numero = readline.questionInt('Digite um número inteiro: ');

if (numero > 0) {
  console.log('Número positivo');
} else if (numero < 0) {
  console.log('Número negativo');
} else {
  console.log('Zero');
} 