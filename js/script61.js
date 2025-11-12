let somaFatorial = 0
let numero = 0
let contador = 1

do{
    numero = parseInt(prompt("Digite o " + contador + "° numero inteiro: "))
    let fatorial = 1
    let contFatorial = 1
do{
    fatorial = fatorial * contFatorial
    contFatorial = contFatorial + 1
}while(contFatorial <= 1)
    
somaFatorial = somaFatorial + fatorial
contador = contador + 1
}while(contador <= 15)
alert("A soma dos fatoriais dos 15 números é: " + somaFatorial)