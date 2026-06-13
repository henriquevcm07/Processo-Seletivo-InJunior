consumoDispositivos = prompt("Qual o valor de consumo de cada dispositivo? ").split(", ");

function analisarConsumo(array){
    let maxEco = parseInt(prompt("Qual o consumo máximo de consumo para a categoria econômico? "))
    categorias = []
    for (let i = 0; i < consumoDispositivos.length;i++){
        if (consumoDispositivos[i]<maxEco){
            categorias.push("Econômico");
        } else if (consumoDispositivos[i]>maxEco){
            categorias.push("Acha que é sócio da Enel");
        } else
            categorias.push("No limite");
    }
    return(categorias);
}
analisarConsumo(consumoDispositivos);

for (let i = 0;i<categorias.length;i++){
    console.log(`Aparelho ${i+1}: ${categorias[i]}`);
}