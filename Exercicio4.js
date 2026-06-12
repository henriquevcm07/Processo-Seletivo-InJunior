//função recursiva para checar se é palindromo
function IsPalindrome(palavra){
    if (palavra.length == 1 || palavra.length == 0){
        return "é palindromo"
    }
    if(palavra[0] == palavra[palavra.length-1]){
        return IsPalindrome(palavra.slice(1,-1))
    }
    return "não é palindromo"
}

let frase = prompt("Digite uma frase: ")
let fraseNova = frase.toLowerCase().replace(/ /g,'') //desconsiderando case e espaços

console.log(IsPalindrome(fraseNova))
alert(IsPalindrome(fraseNova))