let num = prompt("Digite um número = ")*1;

if (num >= 0 && num%2 == 0) {
    console.log(num + ": positivo e par.")
} else if (num >= 0 && num%2 != 0) {
    console.log(num + ": positivo e ímpar.")
} else if (num < 0 && num%2 == 0) {
    console.log(num + ": negativo e par.")
} else {
    console.log(num + ": negativo e ímpar.")
}
