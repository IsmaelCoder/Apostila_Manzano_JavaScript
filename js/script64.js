
let areaComodo = 0
let areaTotal = 0
let resposta = "sim"
do{
    let comodo = prompt("Digite o nome do comodo: ")
    let largura = parseFloat(prompt("Digite a largura do comodo: "))
    let comprimento = parseFloat(prompt("Digite o comprimento do comodo: "))
    areaComodo = largura * comprimento
    alert("A area do(a) " + comodo + " é " + areaComodo)
    areaTotal = areaTotal + areaComodo

    resposta =(prompt("Deseja continuar calculando novos comodos?"))
}while(resposta.toLocaleLowerCase() === "sim")
    alert("A area total da casa é: " + areaTotal)