let letra = document.getElementById("letra");
let img = document.getElementById("img");
let tecla;
let regex = /^[a-zA-Z]$/;
var sintetizador;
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

document.addEventListener('keydown', function (event) {
    if (event.key === "Dead") return;
    if (event.key === " ") {
        limparTela();
        return;
    }
    if (regex.test(event.key)) {
        tecla = event.key;
        falar(tecla);
        letraMaiuscula = tecla.toUpperCase();
        mudarLetra();
        mudarImagem();
        legenda();
    }
});

function mudarLetra() {
    letra.innerHTML = letraMaiuscula;
}

function mudarImagem() {
    img.src = `img/${letraMaiuscula}.jpeg`;
    img.style.display = "block";
}

function falar(letra) {
    sintetizador = new SpeechSynthesisUtterance(letra);
    sintetizador.lang = "pt-BR"; // idioma português
    sintetizador.rate = 0.4;     // velocidade da fala (1 = normal)
    sintetizador.pitch = 0.7;      // tom da voz

    speechSynthesis.cancel();    // interrompe fala anterior, se houver
    speechSynthesis.speak(sintetizador);
}

function legenda() {
    let legenda = legendas[letraMaiuscula];
    descricao.innerHTML = legenda;
}

function limparTela() {
    letra.innerHTML = "";
    img.src = "";
    img.style.display = "none";
    descricao.textContent = "";
}