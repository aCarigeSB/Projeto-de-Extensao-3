
/* ==========================================
   1. CADASTRO DOS ANIMAIS
========================================== */

const animais = [

    {
        id: 1,
        nome: "Rex",
        especie: "cachorro",
        idade: "adulto",
        sexo: "macho",
        porte: "Médio",
        foto: "imagens/cachorro1.jpg"
    },

    {
        id: 2,
        nome: "Luna",
        especie: "gato",
        idade: "filhote",
        sexo: "femea",
        porte: "Pequeno",
        foto: "imagens/gato1.jpg"
    },

    {
        id: 3,
        nome: "Thor",
        especie: "cachorro",
        idade: "jovem",
        sexo: "macho",
        porte: "Grande",
        foto: "imagens/cachorro2.jpg"
    },

    {
        id: 4,
        nome: "Oliver",
        especie: "gato",
        idade: "adulto",
        sexo: "macho",
        porte: "Pequeno",
        foto: "imagens/gato2.jpg"
    },

    {
        id: 5,
        nome: "Mel",
        especie: "cachorro",
        idade: "jovem",
        sexo: "femea",
        porte: "Médio",
        foto: "imagens/cachorro3.jpg"
    },

    {
        id: 6,
        nome: "Nina",
        especie: "gato",
        idade: "filhote",
        sexo: "femea",
        porte: "Pequeno",
        foto: "imagens/gato3.jpg"
    }

];


/* ==========================================
   2. ELEMENTOS HTML
========================================== */

const listaAnimais = document.getElementById("listaAnimais");

const filtroNome = document.getElementById("filtroNome");
const filtroEspecie = document.getElementById("filtroEspecie");
const filtroIdade = document.getElementById("filtroIdade");
const filtroSexo = document.getElementById("filtroSexo");

const contadorAnimais = document.getElementById("contadorAnimais");
const nenhumResultado = document.getElementById("nenhumResultado");

const btnAbrirFiltros = document.getElementById("btnAbrirFiltros");
const caixaFiltros = document.getElementById("caixaFiltros");
const iconeFiltro = document.getElementById("iconeFiltro");

const btnAplicar = document.getElementById("btnAplicar");
const btnLimpar = document.getElementById("btnLimpar");


/* ==========================================
   3. GERAR OS CARDS AUTOMATICAMENTE
========================================== */

function gerarCards(lista) {

    listaAnimais.innerHTML = "";

    lista.forEach(animal => {

        const card = document.createElement("div");
        card.classList.add("card", "card-animal");

        // IMAGEM
        const imagem = document.createElement("img");

        imagem.src = animal.foto;
        imagem.alt = animal.nome;
        imagem.classList.add("card-img-top");

        // CORPO DO CARD
        const corpo = document.createElement("div");
        corpo.classList.add("card-body");

        // NOME
        const titulo = document.createElement("h5");

        titulo.classList.add("card-title");
        titulo.textContent = animal.nome;

        // INFORMAÇÕES
        const descricao = document.createElement("p");

        descricao.classList.add("card-text");

        const especie = animal.especie === "gato"
            ? "Gato"
            : "Cachorro";

        const sexo = animal.sexo === "femea"
            ? "Fêmea"
            : "Macho";

        const idade = animal.idade.charAt(0).toUpperCase()
            + animal.idade.slice(1);

        descricao.textContent =
            `${especie} • ${sexo} • ${idade} • Porte ${animal.porte}`;

        // BOTÃO CONHECER
        const botao = document.createElement("a");

        botao.href = `animal.html?id=${encodeURIComponent(animal.id)}`;
        botao.classList.add("btn", "btn-animal");
        botao.textContent = "Conhecer";

        // MONTAGEM
        corpo.append(titulo, descricao, botao);

        card.append(imagem, corpo);

        listaAnimais.appendChild(card);

    });

    // CONTADOR
    contadorAnimais.textContent =
        lista.length + (lista.length === 1
            ? " animal encontrado"
            : " animais encontrados");

    // MENSAGEM DE RESULTADO VAZIO
    nenhumResultado.hidden = lista.length > 0;

}


/* ==========================================
   4. FILTRAR OS ANIMAIS
========================================== */

function filtrarAnimais() {

    const nome = filtroNome.value.toLowerCase().trim();

    const especie = filtroEspecie.value;
    const idade = filtroIdade.value;
    const sexo = filtroSexo.value;

    const animaisFiltrados = animais.filter(animal => {

        const correspondeNome =
            animal.nome.toLowerCase().includes(nome);

        const correspondeEspecie =
            !especie || animal.especie === especie;

        const correspondeIdade =
            !idade || animal.idade === idade;

        const correspondeSexo =
            !sexo || animal.sexo === sexo;

        return correspondeNome &&
               correspondeEspecie &&
               correspondeIdade &&
               correspondeSexo;

    });

    gerarCards(animaisFiltrados);

}


/* ==========================================
   5. ABRIR E FECHAR A CAIXA DE FILTROS
========================================== */

btnAbrirFiltros.addEventListener("click", () => {

    const aberto = !caixaFiltros.hidden;

    caixaFiltros.hidden = aberto;

    btnAbrirFiltros.setAttribute(
        "aria-expanded",
        String(!aberto)
    );

    iconeFiltro.textContent = aberto ? "＋" : "−";

});


/* ==========================================
   6. APLICAR FILTROS
========================================== */

btnAplicar.addEventListener("click", () => {

    filtrarAnimais();

    caixaFiltros.hidden = true;

    btnAbrirFiltros.setAttribute("aria-expanded", "false");

    iconeFiltro.textContent = "＋";

});


/* ==========================================
   7. LIMPAR FILTROS
========================================== */

btnLimpar.addEventListener("click", () => {

    filtroNome.value = "";
    filtroEspecie.value = "";
    filtroIdade.value = "";
    filtroSexo.value = "";

    filtrarAnimais();

});


/* ==========================================
   8. INICIALIZAÇÃO
========================================== */

gerarCards(animais);
