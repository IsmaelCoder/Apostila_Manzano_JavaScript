let somadora = 0
let contador = 0
let numero= 50

while(numero <= 70){
    if(numero % 2 === 0){
         somadora = somadora + numero
         contador = contador + 1
    }
    numero = numero + 1
}
let media = somadora / contador

alert("A soma dos números pares de 50 a 70 é: " + somadora +  "\nA média aritmética é: " + media)