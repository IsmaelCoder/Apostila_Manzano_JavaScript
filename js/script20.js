let tempo = parseFloat(prompt("Informe o tempo gasto na viagem em horas: "))
let velocidade = parseFloat(prompt("Informe a velocidade media em km/h:"))
distancia = tempo * velocidade
litros_usados = distancia / 12
alert("A velocidade média foi:" + velocidade + "km/h" + "\nO tempo gasto na viagem foi: " + tempo + "h" + "\nA distância percorrida foi: " + distancia + "km" + "\nA quantidade de litros usados foi: " + litros_usados + "L")
