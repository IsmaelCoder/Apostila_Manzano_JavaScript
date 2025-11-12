let valor = 0
let menor = null
let maior = null
do{
    valor = parseInt(prompt("Digite um valor inteiro(digite um valor negativo para parar): "))
if (valor > 0){
    if (maior === null || valor > maior){
        maior = valor
    }
    if(menor === null || valor < menor){
        menor = valor
    }
}
}while (valor >= 0)
    if (maior !== null && menor !== null) {
    alert("O maior valor é: " + maior + "\nO menor valor é: " + menor)
} else {
    alert("Nenhum valor positivo foi informado.")
}