let B = parseInt(prompt("Digite o valor da base: "))
let E = parseInt(prompt("Digite o valor da expoente: "))
let resultado = 1

for(let E2 = 0;E2 <= E; E2++){
    if(E2 === 0){
        resultado = 1
    }else{
        resultado = resultado * B
    }
    alert(B + " elevado a " + E2 + " = " + resultado)
}
