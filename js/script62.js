let contador = 0
let soma = 0
let valores

do{
    valores = parseFloat(prompt("Digite um valor positivo( um negativo para parar): "))
     
    if(valores >= 0){
        soma = soma + valores 
        contador = contador + 1
    }
       
}while(valores >= 0)

    let media = 0

    if (contador > 0){
        media = soma / contador
    }

    alert("O total somatorio é: "+ soma + "\nA media aritmetica é: " + media + "\nO total de valores lidos é: " + contador)