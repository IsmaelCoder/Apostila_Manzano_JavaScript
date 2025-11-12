let A = parseInt(prompt("Digite o valor de A: "))
let B = parseInt(prompt("Digite o valor de B: "))
let C = parseInt(prompt("Digite o valor de C: "))
let D = parseInt(prompt("Digite o valor de D: "))

let resultadoSomaAB = (A + B)
let resultadoSomaAC = (A + C)
let resultadoSomaAD = (A + D)
let resultadoSomaBC = (B + C)
let resultadoSomaBD = (B + D)
let resultadoSomaCD = (B + C)

let resultadoMultiAB = (A * B)
let resultadoMultiAC = (A * C)
let resultadoMultiAD = (A * D)
let resultadoMultiBC = (B * C)
let resultadoMultiBD = (B * D)
let resultadoMultiCD = (B * C)

alert ( 
"A + B = " + resultadoSomaAB + "  |  " + " A * B = " + resultadoMultiAB +
"\nA + C = " + resultadoSomaAC + "  |  " + " A * C = " + resultadoMultiAC +
"\nA + D = " + resultadoSomaAD + "  |  " + " A * D = " + resultadoMultiAD +
"\nB + C = " + resultadoSomaBC + "  |  " + " B * C = " + resultadoMultiBC +
"\nB + D = " + resultadoSomaBD + "  |  " + " B * D = " + resultadoMultiBD +
"\nC + D = " + resultadoSomaCD + "  |  " + " C * D = " + resultadoMultiCD
)

