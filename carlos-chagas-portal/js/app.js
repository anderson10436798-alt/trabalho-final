// 1. Menu Responsivo (igual em todas as 5 páginas)
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// 2. Dados Estáticos de Carlos Chagas - MG (100% sem banco de dados)
const portalData = {
    infos: [
        {
            titulo: "De Urucu a Carlos Chagas",
            categoria: "HISTÓRIA",
            resumo: "Emancipado em 17 de dezembro de 1938 no Vale do Mucuri.",
            conteudo: "A localidade surgiu como povoado de Urucu às margens do Rio Mucuri, cresceu com a Estrada de Ferro Bahia e Minas e recebeu o nome do cientista mineiro Carlos Chagas."
        },
        {
            titulo: "Por que 'Cidade do Boi'?",
            categoria: "CIDADE DO BOI",
            resumo: "A força da pecuária bovina de corte e leite.",
            conteudo: "Com extensas áreas de pastagem, tradição rural e exposições agropecuárias, Carlos Chagas consolidou-se como referência pecuária em Minas Gerais."
        },
        {
            titulo: "Geografia e Rio Mucuri",
            categoria: "GEOGRAFIA",
            resumo: "Localização estratégica no nordeste de Minas Gerais.",
            conteudo: "Inserido no Vale do Mucuri, o município combina relevo com formações graníticas, vales e a presença do Rio Mucuri."
        }
    ],
    atrativos: [
        {
            nome: "Rio Mucuri e Pedras Monumentais",
            tipo: "NATUREZA",
            descricao: "Imponentes formações rochosas de granito e trechos do Rio Mucuri que marcam a paisagem regional.",
            localizacao: "Zona Rural / Entorno Urbano",
            imagem: "img/rio-mucuri.jpg",
            alt: "Trecho do Rio Mucuri e formações rochosas na região de Carlos Chagas - MG"
        },
        {
            nome: "Memória da Estrada de Ferro Bahia e Minas",
            tipo: "PATRIMÔNIO",
            descricao: "História ferroviária que impulsionou o crescimento urbano, o comércio e o transporte na região.",
            localizacao: "Centro",
            imagem: "img/ferrovia-bahia-minas.jpg",
            alt: "Memória ferroviária da Estrada de Ferro Bahia e Minas em Carlos Chagas - MG"
        },
        {
            nome: "Causos e Mistérios do Vale",
            tipo: "CULTURA & MISTÉRIOS",
            descricao: "Histórias de tropeiros, causos antigos e narrativas populares transmitidas entre gerações em Carlos Chagas.",
            localizacao: "Região do Vale do Mucuri",
            imagem: "img/causos-vale.jpg",
            alt: "Paisagem do Vale do Mucuri associada aos causos e tradições locais"
        }
    ],
    perguntas: [
        {
            pergunta: "Qual era o antigo nome de Carlos Chagas antes da emancipação em 1938?",
            opcao_a: "Vila do Mucuri",
            opcao_b: "Urucu",
            opcao_c: "Serra Verde",
            opcao_d: "Porto do Boi",
            resposta_correta: "B",
            explicacao: "Antes de se tornar município em 1938, o povoado era conhecido como Urucu."
        },
        {
            pergunta: "Por que Carlos Chagas ficou conhecida como a 'Cidade do Boi'?",
            opcao_a: "Pela força da pecuária bovina, pastagens férteis e tradição agropecuária",
            opcao_b: "Por causa de um festival de cinema",
            opcao_c: "Por ser uma cidade litorânea",
            opcao_d: "Devido à mineração de carvão",
            resposta_correta: "A",
            explicacao: "A pecuária de corte e leite e a tradição rural marcaram a economia e a identidade da cidade."
        },
        {
            pergunta: "Qual rio importante banha o município de Carlos Chagas?",
            opcao_a: "Rio São Francisco",
            opcao_b: "Rio Doce",
            opcao_c: "Rio Mucuri",
            opcao_d: "Rio Paraíba do Sul",
            resposta_correta: "C",
            explicacao: "Carlos Chagas está situada no Vale do Mucuri, banhada pelo Rio Mucuri."
        },
        {
            pergunta: "Em que ano Carlos Chagas foi emancipada?",
            opcao_a: "1890",
            opcao_b: "1911",
            opcao_c: "1938",
            opcao_d: "1962",
            resposta_correta: "C",
            explicacao: "A emancipação político-administrativa ocorreu em 17 de dezembro de 1938."
        }
    ]
};

// 3. Renderização dos Destaques (index.html)
function renderizarInfos() {
    const infosGrid = document.getElementById("infos-grid");
    if (!infosGrid) return;

    infosGrid.innerHTML = portalData.infos.map(item => `
        <article class="card">
            <span class="card-tag">${item.categoria}</span>
            <h3>${item.titulo}</h3>
            <p><strong>${item.resumo}</strong></p>
            <p>${item.conteudo}</p>
        </article>
    `).join("");
}

// 4. Renderização dos Atrativos com Imagem (cultura.html)
function renderizarAtrativos() {
    const atrativosGrid = document.getElementById("atrativos-grid");
    if (!atrativosGrid) return;

    atrativosGrid.innerHTML = portalData.atrativos.map(item => `
        <article class="card card-with-media">
            <figure class="card-media">
                <img src="${item.imagem}" alt="${item.alt}" loading="lazy">
            </figure>
            <div class="card-body">
                <span class="card-tag">${item.tipo}</span>
                <h3>${item.nome}</h3>
                <p>${item.descricao}</p>
                <small class="location">📍 ${item.localizacao}</small>
            </div>
        </article>
    `).join("");
}

// 5. Lógica do Quiz Interativo (quiz.html)
function iniciarQuiz() {
    const quizBox = document.getElementById("quiz-box");
    if (!quizBox) return;

    let indice = 0;
    let pontos = 0;

    const questionText = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options-container");
    const feedbackText = document.getElementById("feedback-text");
    const nextBtn = document.getElementById("next-btn");
    const perguntas = portalData.perguntas;

    function mostrarPergunta() {
        feedbackText.textContent = "";
        nextBtn.style.display = "none";
        optionsContainer.innerHTML = "";

        const atual = perguntas[indice];
        questionText.textContent = `${indice + 1}. ${atual.pergunta}`;

        const opcoes = [
            { letra: "A", texto: atual.opcao_a },
            { letra: "B", texto: atual.opcao_b },
            { letra: "C", texto: atual.opcao_c },
            { letra: "D", texto: atual.opcao_d }
        ];

        opcoes.forEach(op => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.textContent = `${op.letra}) ${op.texto}`;
            btn.addEventListener("click", () => verificarResposta(op.letra, btn));
            optionsContainer.appendChild(btn);
        });
    }

    function verificarResposta(letraEscolhida, botaoClicado) {
        const atual = perguntas[indice];
        document.querySelectorAll(".option-btn").forEach(btn => {
            btn.disabled = true;
        });

        if (letraEscolhida === atual.resposta_correta) {
            pontos++;
            botaoClicado.style.background = "#d8f3dc";
            botaoClicado.style.borderColor = "#1b4332";
            feedbackText.style.color = "#1b4332";
            feedbackText.textContent = `✅ Correto! ${atual.explicacao}`;
        } else {
            botaoClicado.style.background = "#ffe5ec";
            botaoClicado.style.borderColor = "#d90429";
            feedbackText.style.color = "#d90429";
            feedbackText.textContent = `❌ Resposta correta: ${atual.resposta_correta}. ${atual.explicacao}`;
        }

        nextBtn.style.display = "inline-block";
    }

    nextBtn.onclick = () => {
        indice++;
        if (indice < perguntas.length) {
            mostrarPergunta();
        } else {
            questionText.textContent = `Resultado Final: Você acertou ${pontos} de ${perguntas.length} perguntas!`;
            optionsContainer.innerHTML = "";
            feedbackText.style.color = "#1b4332";
            feedbackText.textContent = "🐂 Parabéns por conhecer mais sobre Carlos Chagas - MG!";
            nextBtn.textContent = "Jogar Novamente";
            nextBtn.onclick = () => {
                indice = 0;
                pontos = 0;
                nextBtn.textContent = "Próxima Pergunta";
                mostrarPergunta();
            };
        }
    };

    mostrarPergunta();
}

// Executa apenas o que existir na página aberta
renderizarInfos();
renderizarAtrativos();
iniciarQuiz();
