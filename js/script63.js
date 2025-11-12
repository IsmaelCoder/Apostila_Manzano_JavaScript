let numeroAtual = 1             
let limite = 10                 

do {
    if (numeroAtual % 2 !== 0) {   
        let fatorialDoNumero = 1
        let multiplicador = 1    

        do {
            fatorialDoNumero = fatorialDoNumero * multiplicador
            multiplicador = multiplicador + 1
        } while (multiplicador <= numeroAtual)

        alert("O fatorial de " + numeroAtual + " é: " + fatorialDoNumero)
    }

    numeroAtual = numeroAtual + 1
} while (numeroAtual <= limite)
