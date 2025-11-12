let dividendo = parseInt(prompt("Digite o primeiro valor: "))
let divisor = parseInt(prompt("Digite o segundo valor: "))
let contador = 0
do{
    dividendo = dividendo - divisor
    if(dividendo >=0){
    contador = contador + 1
    }
}while(dividendo >= 0)
    alert("Divisor cabe " + contador + " vezes no dividendo. ")
    