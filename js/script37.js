
let A = Number(prompt("Digite o valor de A:"));
let B = Number(prompt("Digite o valor de B:"));
let C = Number(prompt("Digite o valor de C:"));


if (A == 0) {
  alert("A deve ser diferente de zero! Não é uma equação do segundo grau.");
} else {
  
  let delta = B * B - 4 * A * C;

  if (delta < 0) {
    alert("Delta é menor que zero. Não existem raízes reais.");
  } else {
    
    let x1 = (-B + Math.sqrt(delta)) / (2 * A);
    let x2 = (-B - Math.sqrt(delta)) / (2 * A);

    if (delta == 0) {
      alert("Delta é zero. Existe uma única raiz real: x = " + x1);
    } else {
      alert("Duas raízes reais:\nx1 = " + x1 + "\nx2 = " + x2);
    }
  }
}
