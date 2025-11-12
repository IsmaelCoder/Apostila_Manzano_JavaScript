let nota1 = parseInt(prompt("Digite a primeira nota: "))
let nota2 = parseInt(prompt("Digite a segunda nota: "))
let nota3 = parseInt(prompt("Digite a terceira nota: "))
let nota4 = parseInt(prompt("Digite a quarta nota: "))

media = (nota1 + nota2 + nota3 + nota4) / 4

if(media >= 5){
    alert("O aluno foi aprovado!" + "\nSua nota é: " + media)
}
else{
    alert("O aluno foi reprovado!" + "\nSua nota é: " + media)
}