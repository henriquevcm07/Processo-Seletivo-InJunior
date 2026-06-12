const a = prompt("Digite o valor de a: ");
const b = prompt("Digite o valor de b: ");
const c = prompt("Digite o valor de c: ");

let disc = (b*b)-(4*a*c);
if (disc<0){
    console.log("Não há raízes reais");
    alert("Não há raízes reais")
}
else if(disc == 0){
    console.log("há apenas uma raíz: "+ (-b/(2*a))); // nesse caso a discriminante é zero, portanto a fórmula pode ser reduzida
    alert("Há apenas uma raiz: "+ (-b/(2*a)))
} else{
    console.log("As raízes são: " + ( (-b + (disc**0.5) ) /(2*a)  ) + " e " + ( (-b - (disc**0.5) ) /(2*a)  ))
    alert("As raízes são: " + ( (-b + (disc**0.5) ) /(2*a)  ) + " e " + ( (-b - (disc**0.5) ) /(2*a)  ))
}