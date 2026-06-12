//taxa real para euro = R$6,10
//taxa real para dolar = R$5,70
const taxaEuro = 6.10
const taxaDolar = 5.70
let valorReais = prompt("Digite a quantia em reais: ")
let valorDolar = valorReais / taxaDolar
let valorEuro = valorReais / taxaEuro

console.log('valor em reais: ' + valorReais)
alert('valor em reais: ' + valorReais)
console.log('valor em dólares: ' + valorDolar)
alert('valor em dólares: ' + valorDolar)
console.log('valor em euros: ' + valorEuro)
alert('valor em euros: '+ valorEuro)