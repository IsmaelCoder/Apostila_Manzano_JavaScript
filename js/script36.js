let nota1 = parseInt(prompt("Digite a primeira nota: "))
let nota2 = parseInt(prompt("Digite a segunda nota: "))
let nota3 = parseInt(prompt("Digite a terceira nota: "))
let nota4 = parseInt(prompt("Digite a quarta nota: "))

let media = parseInt(nota1 + nota2 + nota3 + nota4) / 4

if (media >= 7){
    alert("Aluno aprovado! " + "\nA nota é: " + media)
}
else{
    let exame = parseInt(prompt("Digite a nota do exame: "))
    media = exame + media

    if(media >= 5){
        alert("Aluno aprovado" + "\nA nota é: " + media)
    }
    else{
        alert("Aluno reprovado" + "\nA nota é: " + media)
    }
}