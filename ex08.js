// Depois disso:
// Leia a nota de cada aluno.
// Calcule a média da turma.
// Informe:
// A média final
// Quantos alunos ficaram acima da média
// // Quantos ficaram abaixo da média
const readline = require('readline-sync');
const numeroAlunos = readline.questionInt('Digite o número de alunos: ');

let somaNotas = 0;
let notas = [];

for (let i = 1; i <= numeroAlunos; i++) {
  const nota = readline.questionFloat(`Digite a nota do aluno ${i}: `);
  somaNotas += nota;
  notas.push(nota);
}