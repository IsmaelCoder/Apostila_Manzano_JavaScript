let termoNovo = 1
let termoAnterior = 1
let resultado = 0

alert("Termo 1: " + termoAnterior)
alert("Termo 2: " + termoNovo)

for(let contador = 3; contador <= 15; contador++){
resultado = termoAnterior + termoNovo
alert("Sequencia de Fibonacci:" + "\nTermo: " + contador + ": " + termoAnterior + " + " + termoNovo + " = " + resultado)
termoAnterior = termoNovo
termoNovo = resultado
}