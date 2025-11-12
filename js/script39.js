let n1 = parseInt(prompt("Digite um primeiro numero: "))
let n2 = parseInt(prompt("Digite um segundo numero: "))
let n3 = parseInt(prompt("Digite um terceiro numero: "))
let n4 = parseInt(prompt("Digite um quarto numero: "))

let resultado = ""

if (n1 % 2 === 0 && n1 % 3 === 0){
    resultado = resultado + n1 + " "
}
if (n2 % 2 === 0 && n1 % 3 === 0){
    resultado = resultado + n2 
}
if (n3 % 2 === 0 && n3 % 3 === 0){
    resultado = resultado + n3
}
if (n4 % 2 === 0 && n4 % 3 === 0){
    resultado = resultado + n4
}

if( resultado === ""){
    alert("Nenhum numero é divisivel por 2 e 3.")
} else {
    alert("Os numeros divisiveis por 2 e 3 são: " + resultado)
}