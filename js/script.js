let contador = 0;
let total = 0;

const botoes = document.querySelectorAll(".card button");
const contadorCarrinho = document.getElementById("contador");
const totalCarrinho = document.getElementById("total");
const mensagem = document.getElementById("mensagem");

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        const card = botao.parentElement;
        const precoTexto = card.querySelector(".preco").textContent;
        const preco = Number(
            precoTexto.replace("R$", "").replace(",", ".").trim()
        );

        contador++;
        total += preco;

        contadorCarrinho.textContent = contador;
        totalCarrinho.textContent = total.toFixed(2).replace(".", ",");

        mensagem.textContent = "Produto adicionado ao carrinho!";
        mensagem.style.opacity = "1";

        setTimeout(() => {
            mensagem.style.opacity = "0";
        }, 2000);
    });
});

function abrirMenu(){
    document.getElementById("menu").classList.toggle("ativo");
}