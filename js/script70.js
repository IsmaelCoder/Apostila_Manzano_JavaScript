let acumuladora = 0

for(let somadora = 2; somadora <= 500; somadora++){ 

    if(somadora % 2 === 0){
         acumuladora = acumuladora + somadora
    }
}
alert("O somatorio dos valores pares até o numero 500 é: " + acumuladora )