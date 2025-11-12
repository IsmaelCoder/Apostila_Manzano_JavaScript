for (let numero = 1; numero <= 10; numero++) {
    if (numero % 2 !== 0) {
        let fatorial = 1

        for (let i = numero; i >= 1; i--) {
            fatorial = fatorial * i
        }

        alert("O fatorial de " + numero + " é: " + fatorial)
    }
}
