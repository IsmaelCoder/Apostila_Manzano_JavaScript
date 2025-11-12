let valor1 = parseInt(prompt("Digite o primeiro valor: "))
let valor2 = parseInt(prompt("Digite o segundo valor: "))

if (valor1 > valor2){
    let resultado = valor1 - valor2
    alert("A diferença do maior valor para o menor é: " + resultado)
}
else{
    let resultado = valor2 - valor1
    alert("A diferença do maior valor para o menor é: " + resultado)
}