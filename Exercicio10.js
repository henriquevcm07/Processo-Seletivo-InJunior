time = []
function criarJogador(){
    let jogador = {
        Nome: prompt("Digite o nome do jogador: "),
        Idade: parseInt(prompt("Digite a idade do jogador: ")),
        Posicao: prompt("Digite a posição do jogador: "),
        Pontuacao: parseInt(prompt("Digite a pontuação do jogador")),
    }
    time.push(jogador)
}
function buscarPorPosicao(){
    let encontrou = false;
    let jogadores = [];
    let pos = prompt("Digite a posição a ser buscada: ");
    for (let jogador of time){
        if (jogador.Posicao == pos){
            jogadores.push(jogador.Nome)
            encontrou = true
        }}
    if (encontrou == false){
        return("Não foram encontrados jogadores nessa posição")
    }
    return jogadores}

function listarTime(){
    for (let jogador of time){
        console.log(`${jogador.Nome} (${jogador.Posicao})`)
    }
}

function calcularPontuacaoMedia(){
    let soma = 0;
    for (let jogador of time){
        soma += jogador.Pontuacao;
    }
    return(soma/time.length)
}
let continuar = true

function executarMenu(){
    let operacao = parseInt(prompt("o que deseja fazer: 1 - Adicionar Jogador, 2 - Buscar por posição, 3 - Listar time, 4 - Calcular pontuação média, 5 -sair: "))
    switch(operacao){
        case 1:
            criarJogador();
            executarMenu();
            break;
        case 2:
            console.log(buscarPorPosicao());
            executarMenu();
            break;        
        case 3:
            listarTime();
            executarMenu();
            break;
        case 4:
            console.log("média = " + calcularPontuacaoMedia());
            executarMenu();
            break;
        case 5: 
            break;
        }
}
executarMenu();