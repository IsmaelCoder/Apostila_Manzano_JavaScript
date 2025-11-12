let valor = parseFloat(prompt("Digite o valor da prestação: "))
let taxa = parseFloat(prompt("Digite o valor da taxa: "))
let tempo = parseInt(prompt("Digite o tempo de atraso (em dias): "))
prestacao = valor + (valor * taxa/100) * tempo
alert ("O valor final da prestação é: R$" + prestacao)