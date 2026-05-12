// Um carro tinha 50 litros de combustível e consumiu 30%.
// Mostre:
// Quantos litros restaram.
const combustivelInicial = 50
const percentualConsumido = 30

const litrosConsumidos = (percentualConsumido / 100) * combustivelInicial
const combustivelRestante = combustivelInicial - litrosConsumidos

console.log(`Litros restantes: ${combustivelRestante} litros`)