let graos = 0
let quadro = 1

do{
    graos = graos + 1
    alert("Numero do quadro: " + quadro + " Numero de grãos: " + graos)
    graos = graos + graos
    quadro = quadro + 1
}while(quadro <= 64)