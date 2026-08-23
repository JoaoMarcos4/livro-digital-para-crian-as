let letra = document.getElementById("letra");
let img = document.getElementById("img");
let entrada = document.getElementById("entrada");
let descricao = document.getElementById("descricao");

let regex = /^[a-zA-Z]$/;
let sintetizador;
let letraMaiuscula;

let legendas = {
    A: "Andorinha",
    B: "Banana",
    C: "Cachorro",
    D: "Dinossauro",
    E: "Esqueleto",
    F: "Fantasma",
    G: "Gato",
    H: "Hipopótamo",
    I: "Indio",
    J: "Jumento",
    K: "Kombi",
    L: "Lhama",
    M: "Macaco",
    N: "Newton",
    O: "Ovo",
    P: "Pato",
    Q: "Queijo",
    R: "Robô",
    S: "Sapo",
    T: "Tartaruga",
    U: "Urubu",
    V: "Veado",
    W: "Wafer",
    X: "Xaropinho",
    Y: "Yoda",
    Z: "Zebra"
};

document.addEventListener("keydown", function (event) {
    if (event.key === "Dead") return;

    if (event.key === " ") {
        limparTela();
        return;
    }

    processarLetra(event.key);
});

entrada.addEventListener("input", function () {
    let letraDigitada = entrada.value.trim();

    processarLetra(letraDigitada);

    entrada.value = "";
});

function processarLetra(letraDigitada) {
    if (regex.test(letraDigitada)) {
        letraMaiuscula = letraDigitada.toUpperCase();

        falar(letraDigitada);
        mudarLetra();
        mudarImagem();
        legenda();
    }
}

function mudarLetra() {
    letra.innerHTML = letraMaiuscula;
}

function mudarImagem() {
    img.src = `img/${letraMaiuscula}.jpeg`;
    img.style.display = "block";
}

function falar(letraDigitada) {
    sintetizador = new SpeechSynthesisUtterance(letraDigitada);

    sintetizador.lang = "pt-BR";
    sintetizador.rate = 0.4;
    sintetizador.pitch = 0.7;

    speechSynthesis.cancel();
    speechSynthesis.speak(sintetizador);
}

function legenda() {
    descricao.innerHTML = legendas[letraMaiuscula];
    descricao.style.display = "flex";
}

function limparTela() {
    letra.innerHTML = "";

    img.src = "";
    img.style.display = "none";

    descricao.textContent = "";
    descricao.style.display = "none";
}

document.addEventListener("click", function () {
    entrada.focus();
});