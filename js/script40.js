let n1 = parseInt(prompt("Digite o primeiro numero: "))
let n2 = parseInt(prompt("Digite o segundo numero: "))
let n3 = parseInt(prompt("Digite o terceiro numero: "))
let n4 = parseInt(prompt("Digite o quarto numero: "))
let n5 = parseInt(prompt("Digite o quinto numero: "))
let numeroMaior, numeroMenor

if (n1 > n5 && n1 > n2 && n1 > n3 && n1 > n4){
    numeroMaior = n1
} else if (n2 > n1 && n2 > n5 && n2 > n3 && n2 > n4){
    numeroMaior = n2
} else if (n3 > n1 && n3 > n2 && n3 > n5 && n3 > n4){
    numeroMaior = n3
} else if (n4 > n1 && n4 > n2 && n4 > n3 && n4 > n5){
    numeroMaior = n4
} else if(n5 > n1 && n5 > n2 && n5 > n3 && n5 > n4){
    numeroMaior = n5 
}

if (n1 < n5 && n1 < n2 && n1 < n3 && n1 < n4){
    numeroMenor = n1
}else if (n2 < n1 && n2 < n5 && n2 < n3 && n2 < n4){
    numeroMenor = n2
}else if (n3 < n1 && n3 < n2 && n3 < n5 && n3 < n4){
    numeroMenor = n3
}else if (n4 < n1 && n4 < n2 && n4 < n3 && n4 < n5){
    numeroMenor = n4
}else if(n5 < n1 && n5 < n2 && n5 < n3 && n5 < n4){
    numeroMenor = n5
}

alert("O maior numero é: " + numeroMaior + "\nO menor numero é: " + numeroMenor)