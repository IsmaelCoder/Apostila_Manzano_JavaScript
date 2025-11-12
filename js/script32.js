let votosValidosA = parseInt(prompt("Digite a quantia de votos validos do candidato A: "))
let votosValidosB = parseInt(prompt("Digite a quantia de votos validos do candidato B: "))
let votosValidosC = parseInt(prompt("Digite a quantia de votos validos do candidato C: "))
let votosNulos = parseInt(prompt("Digite a quantia de votos nulos: "))
let votosBrancos = parseInt(prompt("Digite a quantia de votos brancos: "))

eleitores = votosBrancos + votosNulos + votosValidosA + votosValidosB + votosValidosC
votosValidosTotais =  votosValidosA + votosValidosB + votosValidosC
percentualValidos = (votosValidosTotais / eleitores) * 100
percentualVotosA = (votosValidosA / eleitores) * 100
percentualVotosB = (votosValidosB / eleitores) * 100
percentualVotosC = (votosValidosC / eleitores) * 100
percentualVotosNulos = (votosNulos / eleitores) * 100
percentualVotosBrancos = (votosBrancos / eleitores) * 100

alert("Total de votos: " + eleitores + "\nO percentual de votos válidos é: " + percentualValidos + "%" + "\nO percentual de votos válidos do candidato A é: " + percentualVotosA + "%" + "\nO percentual de votos válidos do candidato B é: " + percentualVotosB + "%" + "\nO percentual de votos válidos do candidato C é: " + percentualVotosC + "%" + "\nO percentual de votos nulos é: " + percentualVotosNulos + "%" + "\nO percentual de votos brancos é: " + percentualVotosBrancos + "%")

