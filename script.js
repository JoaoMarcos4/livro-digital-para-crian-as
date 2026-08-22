let letra = document.getElementById("letra");
let img = document.getElementById("img");
let entrada = document.getElementById("entrada");
let descricao = document.getElementById("descricao");

let regex = /^[a-zA-Z]$/;
let sintetizador;
let letraMaiuscula;

let legendas = {
    A: "Arch Linux",
    B: "Barbeiro",
    C: "Cinturão",
    D: "Drácula",
    E: "Espanto",
    F: "Farofeiros",
    G: "Gambiarra",
    H: "Hipopótamo",
    I: "Impossível",
    J: "Jumento",
    K: "Karaoke",
    L: "Lhama",
    M: "Macaco",
    N: "Nariz",
    O: "Ovo",
    P: "Pato",
    Q: "Queijo",
    R: "Ronco",
    S: "Sapo",
    T: "Tatu",
    U: "Urubu",
    V: "Veado",
    W: "Whinderson",
    X: "Xuxa",
    Y: "Yoda",
    Z: "Zé bonitinho"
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