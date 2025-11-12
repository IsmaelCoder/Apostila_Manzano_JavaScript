let A = parseInt(prompt("Digite o primeiro valor: ")) //1
let B = parseInt(prompt("Digite o segundo valor: ")) //2
let C = parseInt(prompt("Digite o terceiro valor: ")) //3
let valorMaior, valorMenor, valorMeio

if (A >= B && A >= C){
    valorMaior = A
 if(B >= C ){
    valorMenor = C
    valorMeio = B
}else{
    valorMenor = B
    valorMeio = C
}
 }else if (B >= A && B >= C){
    valorMaior = B

    if(A >= C){
        valorMenor = C
        valorMeio = A
    }else{
        valorMenor = A
        valorMeio = C
    }
 }else if (C >= A && C >= B){
    valorMaior = C

    if (A >= B){
        valorMenor = B
        valorMeio = A
    }else{
        valorMenor = A
        valorMeio = B
    }
 }

 alert("O valor maior é: " + valorMaior + "\nO valordo meio é: " + valorMeio + "\nO valor menor é: " + valorMenor)