//Elaborar um programa que apresente como resultado o valor de uma potência de uma base 
//qualquer elevada a um expoente qualquer, ou seja, de BE, em que B é o valor da base e E o valor 
//do expoente. Observe que neste exercício não pode ser utilizado o operador de exponenciação do 
//portuguol (^). 

let Expoente = parseInt(prompt("Digite o valor do expoente: "))
let Base = parseInt(prompt("Digite o valor da base: "))
let resultado = 1
let contador = 1

while (contador <= Expoente){
    resultado = resultado * Base
    contador = contador + 1
}
alert(Base + " ^ " + Expoente + " = " + resultado)

