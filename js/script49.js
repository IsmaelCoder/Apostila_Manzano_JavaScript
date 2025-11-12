let expoente = 0
let resultado = 1 // Começa em 1, pois 3 elevado a 0 é 1

// Roda enquanto o expoente for 0, 1, 2... até 15
while (expoente <= 15) {
  
  // 1. Mostra o resultado ATUAL
  alert("3 ^ " + expoente + " = " + resultado)
  
  // 2. Calcula o PRÓXIMO resultado
  resultado = resultado * 3
  
  // 3. Avança o PRÓXIMO expoente
  expoente = expoente + 1
  
}