let anterior = 1;
let atual = 1;
let contador = 3; // já temos os dois primeiros termos: 1 e 1
alert("Termo 1: 1");
alert("Termo 2: 1");

while (contador <= 15) {
let proximo = anterior + atual; // soma dos dois últimos
alert("Termo " + contador + ": " + proximo);

// avança a janela: o atual vira anterior; o próximo vira atual
anterior = atual;
atual = proximo;
contador = contador + 1;
}   