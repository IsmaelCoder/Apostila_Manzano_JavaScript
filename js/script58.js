let numero = 1
let soma = 0
do{
    if(numero % 2 === 0){
        soma = soma + numero 
    }
    numero = numero + 1
}while(numero <= 500)
    alert("O somatorio dos numeros pares até 500 é: " + soma)