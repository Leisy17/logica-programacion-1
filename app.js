//let prompt = require('prompt-sync')();

let a = Number(prompt('Inserte primer número '));
let b = Number(prompt('Inserte segundo número '));
let c = Number(prompt('Inserte tercer número '));

if (a === b && a === c) {
    console.log("Los números ingresados son iguales");
}

let mayor, centro, menor;
if (a > b && a > c) {
    mayor = a;
} else if (b > a && b > c) {
    mayor = b;
} else {
    mayor = c;
}

if (a < b && a < c) {
    menor = a;
} else if (b < a && b < c) {
    menor = b;
} else {
    menor = c;
}

centro = a+b+c-mayor-menor;

console.log(`${mayor}, ${centro}, ${menor} \n${menor}, ${centro}, ${mayor}`);

