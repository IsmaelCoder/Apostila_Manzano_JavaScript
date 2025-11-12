let SM = parseFloat(prompt("Digite o salario mensal: "))
let PR = parseFloat(prompt("Digite o valor do reajuste: %"))

resultado = (PR / 100 * SM) + SM

alert("O valor do salario com reajuste é: " + resultado)