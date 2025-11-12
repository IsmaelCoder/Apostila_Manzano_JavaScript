let base = 3
let resultado = 1
for(let expoente = 0; expoente <= 15; expoente++){
    if(expoente === 0){
        resultado = 1
    }else{
        resultado = resultado * base
    }
    alert(base + " elevado a " + expoente + " = " + resultado)
}