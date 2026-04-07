function somar() {
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);

    const resultado = num1 + num2;
    document.getElementById("resultado").textContent =
     `Resultado da soma é: ${resultado}`;
}

document.getElementById("calcular").addEventListener("click", somar);



