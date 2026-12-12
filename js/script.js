// Abrir e fechar a barra lateral de adoção em telas menores

function expandirSidebar() {

    if (window.innerWidth > 768) return;

    const sidebar = document.getElementById("sidebarAdocao");
    const botao = document.querySelector(".sidebar-toggle");
    const seta = document.getElementById("setaSidebar");

    sidebar.classList.toggle("expandida");

    const expandida = sidebar.classList.contains("expandida");

    botao.setAttribute("aria-expanded", expandida);

    seta.textContent = expandida ? "−" : "＋";
}


// Scroll Smooth para links internos
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        const destino = document.querySelector(this.getAttribute("href"));

        if (!destino) return;

        e.preventDefault();

        const inicio = window.scrollY;
        const fim = destino.getBoundingClientRect().top + window.scrollY;
        const duracao = 1500;
        let tempoInicial = null;

        function animar(tempo) {
            if (!tempoInicial) tempoInicial = tempo;

            const progresso = Math.min((tempo - tempoInicial) / duracao, 1);
            const suavizado = 1 - Math.pow(1 - progresso, 4);

            window.scrollTo(0, inicio + (fim - inicio) * suavizado);

            if (progresso < 1) {
                requestAnimationFrame(animar);
            }
        }

        requestAnimationFrame(animar);
    });
});







document.addEventListener("DOMContentLoaded", () => {

    console.log("JavaScript carregado!");

    const botao = document.getElementById("botaoDoacao");
    const cartao = document.getElementById("cartaoPix");
    const fechar = document.getElementById("fecharPix");

    const botoesCopiar = document.querySelectorAll(".copiar-pix");
    const mensagemPix = document.getElementById("mensagemPix");

    // Abrir cartão
    botao.addEventListener("click", () => {
        cartao.classList.add("ativo");
    });

    // Fechar cartão
    fechar.addEventListener("click", () => {
        cartao.classList.remove("ativo");
    });

    // Copiar cada chave PIX
    botoesCopiar.forEach((botaoCopiar) => {

        botaoCopiar.addEventListener("click", async () => {

            const texto = botaoCopiar.dataset.chave;

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(texto);
                } else {
                    const campo = document.createElement("textarea");
                    campo.value = texto;

                    document.body.appendChild(campo);
                    campo.select();

                    const copiou = document.execCommand("copy");
                    campo.remove();

                    if (!copiou) throw new Error("Falha ao copiar");
                }

                mensagemPix.textContent = "Chave PIX copiada com sucesso!";

            } catch (erro) {
                mensagemPix.textContent = "Não foi possível copiar. Copie manualmente.";
            }

        });

    });

});
