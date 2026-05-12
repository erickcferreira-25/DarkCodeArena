
const readline = require('readline-sync')
const totalQuestoes = readline.questionInt('Digite a quantidade total de questões: ')
const acertos = readline.questionInt('Digite a quantidade de acertos: ')

const percentualAcertos = (acertos / totalQuestoes) * 100

console.log(`Percentual de acertos: ${percentualAcertos}%`)