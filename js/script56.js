    let menorValor = null
    let maiorValor = null
    let valor

    do{
        valor = parseInt(prompt("Digite um numero(negativo para sair): "))

        if(valor >= 0){
            if(maiorValor === null){
                maiorValor = valor
                menorValor = valor
            }else{
                if(valor > maiorValor)
                    maiorValor = valor
            }
                if(valor < menorValor){
                    menorValor = valor
                }
            }
    }while (valor >= 0)

    alert("Maior valor informado: " + maiorValor);
    alert("Menor valor informado: " + menorValor);