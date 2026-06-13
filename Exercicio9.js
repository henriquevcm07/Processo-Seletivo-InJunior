function compactarTexto(texto){
    compactado = [];
    let cont = 1;

    for (let i = 1; i<=texto.length;i++){
        if (texto[i] == texto[i-1]){
            cont++;
        }
        else{
            compactado.push({caracter: texto[i-1], quantidade: cont});
            cont = 1;
        }
    }
    let resposta = "";
    for (item of compactado){
            resposta += `${item.caracter}${item.quantidade}`;
        }
    return resposta;
}
console.log(compactarTexto("hhhhkktt"))
