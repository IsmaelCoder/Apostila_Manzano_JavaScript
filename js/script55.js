let areaTotal = 0
let resposta

do{
   let comodo = prompt("Digite o nome do comodo: ")
   let largura = parseInt(prompt("Digite a largura do comodo: "))
   let comprimento = parseInt(prompt("Digite o comprimento do comodo: "))

   let areaComodo = largura * comprimento
   alert("A area do comodo " + comodo + " é: " + areaComodo)
   areaTotal= areaTotal + areaComodo
   resposta = prompt("Deseja calcular outro comodo?(sim ou nao")

}while(resposta.toUpperCase() !== "NAO" ){
    alert("A area total da casa é: " + areaTotal + " m²")
}