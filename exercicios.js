// Exercício 01
function exercicio01() {
    alert("SuperDev 7ª Edição");
}

// Exercício 02
function exercicio02() {
    let nome = "Guilherme";
    let idade = 20;
    let peso = 54;
    let altura = 1.78;
    console.log("Nome:", nome);
    console.log("Idade:", idade);
    console.log("Peso:", peso);
    console.log("Altura:", altura);
}

// Exercício 03 - Corrigido:
function exercicio03() {
    let personagens = [
        { personagem: "Yuki", raca: "Humano", skill: "Necromancia", pais: "Zarok", rota: "Leste" },
        { personagem: "Lia", raca: "Elfa", skill: "Arco e Flecha", pais: "Sylvan", rota: "Norte" },
        { personagem: "Thorg", raca: "Orc", skill: "Força Bruta", pais: "Brak", rota: "Sul" }
    ];
    console.log(personagens);
}

// Exercício 04 -
function exercicio04() {
    let nome = "Lucas";
    let peso = 80;
    let altura = 1.82;
    let imc = peso / (altura * altura);
    console.log(`O IMC de ${nome} é ${imc.toFixed(2)}`);
}

// Exercício 05
function exercicio05() {
    let numero1 = 10;
    let numero2 = 5;
    console.log("Soma:", numero1 + numero2);
    console.log("Subtração:", numero1 - numero2);
    console.log("Multiplicação:", numero1 * numero2);
    console.log("Divisão:", numero1 / numero2);
}

// Exercício 06
function exercicio06() {
    let placaMae = { modelo: "ASUS Prime", preco: 800 };
    let placaVideo = { modelo: "RTX 4060", preco: 2500 };
    let processador = { modelo: "Ryzen 5 5600X", preco: 1000 };
    let memoria = { modelo: "16GB DDR4", preco: 300 };
    let fonte = { modelo: "Corsair 650W", preco: 450 };
    let total = placaMae.preco + placaVideo.preco + processador.preco + memoria.preco + fonte.preco;
    console.log("Placa Mãe:", placaMae);
    console.log("Placa de Vídeo:", placaVideo);
    console.log("Processador:", processador);
    console.log("Memória RAM:", memoria);
    console.log("Fonte:", fonte);
    console.log("Total do Computador: R$", total);
}

// Exercício 07 - if, else if, else
function exercicio07() {
    let idade = 18;
    if (idade < 13) {
        console.log("Criança");
    } else if (idade >= 13 && idade < 18) {
        console.log("Adolescente");
    } else {
        console.log("Adulto");
    }
}

// Exercício 08 - While
function exercicio08() {
    let contador = 1;
    while (contador <= 5) {
        console.log("Contador:", contador);
        contador++;
    }
}

// Exercício 09 - Vetor
function exercicio09() {
    let frutas = ["Maçã", "Banana", "Uva", "Morango"];
    for (let i = 0; i < frutas.length; i++) {
        console.log("Fruta:", frutas[i]);
    }
}

// Exercício 10 - For
function exercicio10() {
    for (let i = 1; i <= 5; i++) {
        console.log("Número:", i);
    }
}
