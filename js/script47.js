let contadora = 1
let somadora = 0

while (contadora <= 500) {
    if (contadora % 2 === 0) {
        somadora = contadora + somadora
    }
    contadora = contadora + 1 
}
alert(somadora)