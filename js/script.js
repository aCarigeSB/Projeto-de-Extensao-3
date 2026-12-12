/* Abrir e fechar a barra lateral de adoção em telas menores */

function expandirSidebar() {

    // Impede interação no computador
    if (window.innerWidth > 768) return;

    const sidebar = document.getElementById("sidebarAdocao");
    const botao = document.querySelector(".sidebar-toggle");
    const seta = document.getElementById("setaSidebar");

    // Alterna expansão
    sidebar.classList.toggle("expandida");

    const expandida = sidebar.classList.contains("expandida");

    // Atualiza acessibilidade
    botao.setAttribute("aria-expanded", expandida);

    // Atualiza símbolo
    seta.textContent = expandida ? "−" : "＋";
}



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