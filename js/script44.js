let nome = prompt("Digite seu nome: ")
let genero = prompt("Digite seu genero: ")

if (genero === "masculino" || genero === "Masculino"){
    alert("Ilmo Sr. " + nome)
}else if (genero === "feminino" || genero === "Feminino"){
    alert("Ilma Sra. " + nome)
}