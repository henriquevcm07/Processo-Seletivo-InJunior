let nome;
let cont = 0;
let fila = [];
continuar = true;
while (continuar){
    cont += 1
    alert("fila: " + fila.map((nome, index) => `${index + 1}: ${nome}`).join(', '));
    let op = parseInt(prompt("Qual ação deseja realizar: 1 - Novo cliente, 2 - Atender cliente, 3 - sair"))
    switch(op){
        case 1:
            nome = prompt("Qual o nome do cliente")
            fila.push(nome)
            break;
        case 2:
            nome = fila[0]
            fila.shift();
            alert("atendendo "+ nome)
            break;
        case 3:
            continuar = false;
            break;
        }}