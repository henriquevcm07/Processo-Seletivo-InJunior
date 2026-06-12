//recursão para calcular fatorial
function Fatorial(valor){
    if (valor == 1){ //caso base é 1, pois o programa já não aceitaria o 0
        return valor
    }
    return valor * Fatorial(valor-1)
}

let continuar; // condição para reiniciar o programa

//loop principal
while (continuar != 'n' && continuar != 'N'){
    let valor = prompt("Digite o valor do qual deseja obter a fatorial: ")
    if (valor <= 0){ //validação da entrada
        alert("Valor inválido, tente valores inteiros positivos")
    }
    else{
        console.log(Fatorial(valor))
        alert(Fatorial(valor))
        continuar = prompt("Deseja calcular outro fatorial (S/N)? ")
    }
}