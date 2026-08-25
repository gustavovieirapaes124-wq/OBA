/* ==========================================
   ALUNOS DA FASE PRÉ-SELETIVA
========================================== */

const students = [

    ["Victor Redini", "aluno1.jpeg"],

    ["Pedro Miguel Oliveira Torres", "aluno2.jpeg"],

    ["Maria Vitória de Souza Barbosa", "aluno3.jpeg"],

    ["Luis Felipe Serafim da Silva", "aluno4.jpeg"],

    ["Lucas Shigueiki Fernandes Susuki", "aluno5.jpeg"],

    ["Isabelly Rodrigues de França", "aluno6.jpeg"],

    ["Caio Guimarães de Oliveira", "aluno7.jpeg"],

    ["Ingride dos Santos Silva", "aluno8.jpeg"],

    ["Danilo Oliveira de Paula", "aluno9.jpeg"]

];



/* ==========================================
   CRIAÇÃO DOS CARDS DOS ALUNOS
========================================== */

const studentGrid =
    document.getElementById("studentGrid");


students.forEach((student, index) => {

    const card =
        document.createElement("article");

    card.className = "student-card";


    card.innerHTML = `

        <img
            src="assets/img/${student[1]}"
            alt="Foto de ${student[0]}"
            onerror="this.classList.add('missing')"
        >

        <div class="student-info">

            <small>
                CONVOCADO • FASE PRÉ-SELETIVA
            </small>

            <h3>
                ${student[0]}
            </h3>

        </div>

    `;


    card.addEventListener("click", () => {

        openStudent(index);

    });


    studentGrid.appendChild(card);

});



/* ==========================================
   CONTEÚDOS DE ESTUDO
========================================== */

const topics = [

    [
        "⭐",
        "Astronomia de posição",

        "Esfera celeste, horizonte, zênite, nadir, meridiano, pontos cardeais, latitude, declinação, altura, cartas celestes, constelações, nascimento e ocaso, equinócios e solstícios."
    ],


    [
        "🌙",
        "Lua, fases e eclipses",

        "Fases da Lua, período sinódico e sideral, eclipses solares e lunares, alinhamentos, inclinação da órbita lunar, marés, sizígia e movimento aparente da Lua."
    ],


    [
        "☀️",
        "Terra, Sol e estações",

        "Rotação, translação, dia solar e sideral, solstícios, equinócios, inclinação do eixo terrestre, movimento aparente do Sol, altura solar, azimute, passagem pelo meridiano e zênite."
    ],


    [
        "⭐",
        "Estrelas e evolução estelar",

        "Diagrama Hertzsprung-Russell, sequência principal, gigantes vermelhas, anãs brancas, supergigantes, nascimento e evolução das estrelas, fusão nuclear, temperatura, luminosidade, magnitude, estrelas variáveis e Cefeidas."
    ],


    [
        "🌌",
        "Movimento das estrelas",

        "Movimento próprio, paralaxe, distância em parsecs, segundo de arco e mudança aparente das constelações ao longo do tempo. Relação fundamental: d = 1/p."
    ],


    [
        "🪐",
        "Órbitas e gravitação",

        "Lei da Gravitação Universal, Leis de Kepler, órbitas circulares e elípticas, período orbital, raio orbital, velocidade orbital, apogeu, perigeu e força gravitacional."
    ],


    [
        "🔭",
        "Telescópios",

        "Telescópios refratores e refletores, abertura, distância focal, razão focal, aumento, montagem altazimutal, montagem equatorial, montagem Dobsoniana, montagem equatorial germânica e focos Newtoniano, Cassegrain e Coudé."
    ],


    [
        "🌈",
        "Radiação e espectro eletromagnético",

        "Ondas eletromagnéticas, rádio, micro-ondas, infravermelho, luz visível, ultravioleta, raios X e raios gama, absorção atmosférica, telescópios espaciais, comprimento de onda e frequência."
    ],


    [
        "🌌",
        "Cosmologia",

        "Expansão do Universo, Lei de Hubble, velocidade de recessão, distância, desvio para o vermelho e efeito Doppler."
    ],


    [
        "📊",
        "Gráficos e interpretação",

        "Treine a leitura e interpretação de gráficos, cartas celestes, imagens de telescópios, mapas, esquemas geométricos, tabelas e dados de satélites."
    ]

];



/* ==========================================
   CRIAÇÃO DOS TÓPICOS
========================================== */

const topicGrid =
    document.getElementById("topics");


topics.forEach((topic) => {

    const element =
        document.createElement("article");

    element.className = "topic";


    element.innerHTML = `

        <div class="topic-head">

            <span class="topic-icon">
                ${topic[0]}
            </span>

            <h3>
                ${topic[1]}
            </h3>

            <span
                class="topic-plus"
                style="
                    margin-left:auto;
                    color:#66778d;
                "
            >
                +
            </span>

        </div>


        <div class="topic-body">

            <p>
                ${topic[2]}
            </p>

        </div>

    `;


    const header =
        element.querySelector(".topic-head");


    header.addEventListener("click", () => {

        element.classList.toggle("open");


        const plus =
            element.querySelector(".topic-plus");


        if (element.classList.contains("open")) {

            plus.textContent = "−";

        } else {

            plus.textContent = "+";

        }

    });


    topicGrid.appendChild(element);

});



/* ==========================================
   ABRIR PERFIL DO ALUNO
========================================== */

function openStudent(index) {

    const student =
        students[index];


    const content =
        document.getElementById("studentContent");


    content.innerHTML = `

        <img

            class="profile-photo"

            src="assets/img/${student[1]}"

            alt="Foto de ${student[0]}"

            onerror="
                this.classList.add('missing')
            "

        >


        <div class="profile-tag">

            FASE PRÉ-SELETIVA • OBA 2026

        </div>


        <h2>

            ${student[0]}

        </h2>


        <p class="profile-copy">

            Você faz parte do grupo de estudantes
            da EMEF Ineura Rodrigues de Lima que
            recebeu a oportunidade de participar
            do processo de seleção das equipes
            internacionais.

            <br><br>

            Este é o momento de manter uma rotina
            de estudos e aproveitar todos os
            materiais disponíveis.

        </p>


        <div class="progress">

            <i class="on"></i>

            <i class="on"></i>

            <i class="on"></i>

            <i></i>

            <i></i>

        </div>


        <div class="profile-note">

            <strong>
                Próximo foco:
            </strong>

            preparação constante para as
            provas online.

            O desempenho desta etapa pode
            abrir caminho para as fases seguintes.

        </div>

    `;


    document
        .getElementById("studentModal")
        .classList.add("show");


    document.body.style.overflow =
        "hidden";

}



/* ==========================================
   FECHAR MODAIS
========================================== */

function closeModal(id) {

    const modal =
        document.getElementById(id);


    modal.classList.remove("show");


    document.body.style.overflow =
        "";


    /*
       Se for o modal do vídeo,
       pausa o vídeo ao fechar.
    */

    if (id === "videoModal") {

        const video =
            document.getElementById("gustavoVideo");


        video.pause();


        video.currentTime = 0;

    }

}



/* ==========================================
   BOTÕES DE FECHAR
========================================== */

document
    .querySelectorAll("[data-close]")
    .forEach(button => {

        button.addEventListener("click", () => {

            closeModal(
                button.dataset.close
            );

        });

    });



/* ==========================================
   ABRIR VÍDEO DO GUSTAVO
========================================== */

const openVideo =
    document.getElementById("openVideo");


openVideo.addEventListener("click", () => {

    const modal =
        document.getElementById("videoModal");


    modal.classList.add("show");


    document.body.style.overflow =
        "hidden";


    const video =
        document.getElementById("gustavoVideo");


    video.load();

});



/* ==========================================
   FECHAR MODAL CLICANDO FORA
========================================== */

document
    .querySelectorAll(".modal")
    .forEach(modal => {

        modal.addEventListener("click", (event) => {

            if (event.target === modal) {

                closeModal(modal.id);

            }

        });

    });



/* ==========================================
   MENU DO CELULAR
========================================== */

const menuButton =
    document.querySelector(".menu-btn");


const menu =
    document.getElementById("menu");


menuButton.addEventListener("click", () => {

    menu.classList.toggle("open");

});



/* ==========================================
   FECHAR MENU AO CLICAR EM UM LINK
========================================== */

document
    .querySelectorAll("#menu a")
    .forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("open");

        });

    });



/* ==========================================
   TECLA ESC FECHA OS MODAIS
========================================== */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        document
            .querySelectorAll(".modal.show")
            .forEach(modal => {

                closeModal(modal.id);

            });

    }

});