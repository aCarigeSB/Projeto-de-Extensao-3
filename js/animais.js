
// ---------------------------- CADASTRO DOS ANIMAIS ----------------------------

const animais = [

    {
        id: 1,
        nome: "Julieta",
        especie: "cachorro",
        idade: "filhote",
        sexo: "femea",
        porte: "Médio",
        descricao: " ",
        foto: "img/animais/Julieta.png"
    },

    {
        id: 2,
        nome: "Romeu",
        especie: "cachorro",
        idade: "filhote",
        sexo: "macho",
        porte: "Médio",
        descricao: " ",
        foto: "img/animais/Romeu.png"
    },

    {
        id: 3,
        nome: "Sophia",
        especie: "cachorro",
        idade: "adulto",
        sexo: "femea",
        porte: "Médio",
        descricao: "Vermifugada, Castrada, Vacinada",
        foto: "img/animais/Sophia.png"
    },

    {
        id: 4,
        nome: "Ben-Hur",
        especie: "cachorro",
        idade: "adulto",
        sexo: "macho",
        porte: "Médio",
        descricao: "Vermifugado, Castrado, Vacinado",
        foto: "img/animais/Ben-Hur.png"
    },

    {
        id: 5,
        nome: "Quinzinho",
        especie: "cachorro",
        idade: "adulto",
        sexo: "macho",
        porte: "Médio",
        descricao: "Vermifugado, Castrado, Vacinado",
        foto: "img/animais/Quinzinho.png"
    },

    {
        id: 6,
        nome: "Toquinho",
        especie: "cachorro",
        idade: "adulto",
        sexo: "macho",
        porte: "Médio",
        foto: "img/animais/Toquinho.png"
    }

];

// ---------------------------- ELEMENTOS HTML ----------------------------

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


// ---------------------------- GERAR OS CARDS ----------------------------

function gerarCards(lista) {

    listaAnimais.innerHTML = "";

    lista.forEach(animal => {

        const card = document.createElement("div");
        card.classList.add("card", "card-animal");

        const imagem = document.createElement("img");

        imagem.src = animal.foto;
        imagem.alt = animal.nome;
        imagem.classList.add("card-img-top");

        const corpo = document.createElement("div");
        corpo.classList.add("card-body");

        const titulo = document.createElement("h5");

        titulo.classList.add("card-title");
        titulo.textContent = animal.nome;

        const informacoes = document.createElement("p");
        informacoes.classList.add("card-text");

        const sexo = animal.sexo === "femea"
            ? "Fêmea"
            : "Macho";

        const idade = animal.idade.charAt(0).toUpperCase()
            + animal.idade.slice(1);

        informacoes.textContent =
            `${sexo} • ${idade} • Porte ${animal.porte}`;

        const descricao = document.createElement("p");
        descricao.classList.add("card-text");
        descricao.textContent = animal.descricao || "Conheça esse AUmigo!";

        const botao = document.createElement("a");

        botao.href = "https://www.instagram.com/aumigos_adote/";
        botao.target = "_blank";
        botao.classList.add("btn", "btn-animal");
        botao.textContent = "Conhecer";

        corpo.append(titulo, informacoes, descricao, botao);
        card.append(imagem, corpo);

        listaAnimais.appendChild(card);

    });

    nenhumResultado.hidden = lista.length > 0;

}


// ---------------------------- FILTROS ----------------------------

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


// ---------------------------- CAIXA DE FILTROS ----------------------------

btnAbrirFiltros.addEventListener("click", () => {

    const aberto = !caixaFiltros.hidden;

    caixaFiltros.hidden = aberto;

    btnAbrirFiltros.setAttribute(
        "aria-expanded",
        String(!aberto)
    );

    iconeFiltro.textContent = aberto ? "＋" : "−";

});

btnAplicar.addEventListener("click", () => {

    filtrarAnimais();

    caixaFiltros.hidden = true;

    btnAbrirFiltros.setAttribute("aria-expanded", "false");

    iconeFiltro.textContent = "＋";

});

btnLimpar.addEventListener("click", () => {

    filtroNome.value = "";
    filtroEspecie.value = "";
    filtroIdade.value = "";
    filtroSexo.value = "";

    filtrarAnimais();

});

// ---------------------------- INICIALIZANDO ----------------------------

gerarCards(animais);
