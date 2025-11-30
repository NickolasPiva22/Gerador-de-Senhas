const campoSenha = document.getElementById("senha");
const botaoGerar = document.getElementById("gerar");
const tamanhoInput = document.getElementById("tamanho");
const usarNumeros = document.getElementById("usarNumeros");
const usarSimbolos = document.getElementById("usarSimbolos");

function gerarSenha() {

    let letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let numeros = "0123456789";
    let simbolos = "!@#$%^&*()_-+=<>?/{}[]|";

    let caracteres = letras;

    if (usarNumeros.checked) {
        caracteres += numeros;
    }

    if (usarSimbolos.checked) {
        caracteres += simbolos;
    }

    let senha = "";
    let tamanho = Number(tamanhoInput.value);

    for (let i = 0; i < tamanho; i++) {
        const random = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[random];
    }

    campoSenha.value = senha;
}

botaoGerar.addEventListener("click", gerarSenha);

const botaoCopiar = document.getElementById("copiar");

botaoCopiar.addEventListener("click", () => {
    navigator.clipboard.writeText(campoSenha.value);
    alert("Senha copiada!");
});

