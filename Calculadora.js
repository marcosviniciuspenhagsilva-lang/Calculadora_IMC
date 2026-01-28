function calcularIMC() {
    //entrda de dados
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    //prossessamento dos dados
    let imc = peso / (altura * altura);
    let valorfinal = imc;

    //saida de dados prossessados
    if (imc < 18.5) {
        document.getElementById("resultado").textContent = "Abaixo do peso. Seu IMC é: " + imc.toFixed(2);
    } else if (imc >= 18.5 && imc < 24.9) {
        document.getElementById("resultado").textContent = "Peso normal. Seu IMC é: " + imc.toFixed(2);
    } else if (imc >= 25 && imc < 29.9) {
        document.getElementById("resultado").textContent = "Sobrepeso. Seu IMC é: " + imc.toFixed(2);
    } else if (imc >= 30) {
        document.getElementById("resultado").textContent = "Obesidade. Seu IMC é: " + imc.toFixed(2);
    }

    return valorfinal;
} 