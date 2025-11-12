let valor = parseInt(prompt("Digite um número: "))
let resultado = 0

for(let acumuladora = 1; acumuladora <= 10; acumuladora++ ){
    resultado = valor * acumuladora
    alert(valor + " x " + acumuladora + " = " + resultado)
}