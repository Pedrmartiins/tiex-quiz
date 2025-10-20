const questions = [
    {
        question: "O que mais te desperta curiosidade?",
        options: {
            a: "Como os aplicativos e sistemas funcionam por trás das telas", 
            b: "Como as máquinas e robôs executam seus movimentos",
            c: "Como unir o digital e o físico em um só projeto"
        }
    },
    {
        question: "Você prefere trabalhar com:",
        options: {
            a: "Computadores e softwares",
            b: "Equipamentos e máquinas",
            c: "Um pouco dos dois"
        }
    },
    {
        question: "Quando algo não funciona direito, você tende a:",
        options: {
            a: "Analisar o problema e revisar o código",
            b: "Abrir o aparelho e investigar o que está errado fisicamente",
            c: "Procurar uma forma prática e rápida de resolver"
        }
    },
    {
        question: "Você gostaria mais de:",
        options: {
            a: "Criar aplicativos e sistemas para pessoas e empresas",
            b: "Desenvolver máquinas automatizadas e robôs",
            c: "Trabalhar em projetos que conectem software e hardware"
        }
    },
    {
        question: "Qual dessas atividades te parece mais interessante?",
        options: {
            a: "Programar e ver um software funcionando",
            b: "Montar e testar um sistema com motores e sensores",
            c: "Integrar um sistema digital com um equipamento físico"
        }
    },
    {
        question: "Você se sente mais confortável com:",
        options: {
            a: "Lógica, algoritmos e programação",
            b: "Mecânica, eletrônica e controle",
            c: "Resolver problemas que envolvem várias áreas ao mesmo tempo"
        }
    },
    {
        question: "O que você mais gosta de ver funcionando?",
        options: {
            a: "Um site ou aplicativo fluindo perfeitamente",
            b: "Uma máquina automatizada executando uma tarefa sozinha",
            c: "Um sistema que combina software e robótica"
        }
    },
    {
        question: "Qual tipo de erro você prefere resolver?",
        options: {
            a: "Um bug no código",
            b: "Um defeito elétrico ou mecânico",
            c: "Um problema de integração entre os dois"
        }
    },
    {
        question: "Você se considera mais:",
        options: {
            a: "Analítico e lógico",
            b: "Prático e experimental",
            c: "Criativo e adaptável"
        }
    },
    {
        question: "Você aprende melhor quando:",
        options: {
            a: "Estuda conceitos teóricos e códigos",
            b: "Coloca a mão na massa e testa na prática",
            c: "Alterna entre teoria e prática"
        }
    },
    {
        question: "Onde você se imagina trabalhando no futuro?",
        options: {
            a: "Em uma empresa de tecnologia, desenvolvendo softwares",
            b: "Em uma indústria automatizada, mexendo com máquinas e robôs",
            c: "Em um ambiente que conecte tecnologia digital e automação"
        }
    },
    {
        question: "Qual tipo de inovação mais te empolga?",
        options: {
            a: "Aplicativos, inteligência artificial e dados",
            b: "Robótica, automação e controle",
            c: "Internet das Coisas (IoT), onde tudo se conecta"
        }
    }
];

let currentQuestionIndex = 0;
let adsScore = 0;
let mecScore = 0;

const quizContainer = document.getElementById("quiz");
const resultContainer = document.getElementById("result");
const resultText = document.getElementById("result-text");
const scoresDisplay = document.getElementById("scores");
const resultImage = document.getElementById("result-image"); // Pegando o elemento

function loadQuestion() {
    // Garante que o quiz de perguntas esteja visível e o resultado oculto
    quizContainer.classList.remove("hidden");
    resultContainer.classList.add("hidden");

    if (currentQuestionIndex >= questions.length) {
        showResult();
        return;
    }

    const q = questions[currentQuestionIndex];
    quizContainer.innerHTML = `
        <div class="question">
            <h3>${currentQuestionIndex + 1}. ${q.question}</h3>
            <div class="options">
                ${Object.entries(q.options)
                    .map(
                        ([key, text]) =>
                            `<button onclick="selectAnswer('${key}')">${text}</button>`
                    )
                    .join("")}
            </div>
        </div>
    `;
}

function selectAnswer(option) {
    // Lógica de pontuação: 'a' para ADS, 'b' para Mecatrônica, 'c' para Ambos
    if (option === "a") { 
        adsScore++;
    } else if (option === "b") { 
        mecScore++;
    } else if (option === "c") { 
        adsScore += 0.5;
        mecScore += 0.5;
    }

    currentQuestionIndex++;
    loadQuestion();
}

function showResult() {
    quizContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");

    let suggestion = "";
    let finalImageSrc = "";
    
    if (adsScore > mecScore) {
        suggestion =
            "Você tem um perfil **Analítico e Lógico**, ideal para **Análise e Desenvolvimento de Sistemas (ADS)**! Velma aprova sua paixão por desvendar o código!";
        // USANDO O NOME DE ARQUIVO QUE VOCÊ ESPECIFICOU
        finalImageSrc = "velma.png"; 
    } else if (mecScore > adsScore) {
        suggestion =
            "Seu perfil é de um **Líder e Construtor**, perfeito para **Mecatrônica Industrial**! Fred já está te chamando para montar o próximo robô!";
        // USANDO O NOME DE ARQUIVO QUE VOCÊ ESPECIFICOU
        finalImageSrc = "fred.png"; 
    } else {
        suggestion =
            "Seu perfil é **Equilibrado**! Você pode se dar muito bem em **ADS** (código) quanto em **Mecatrônica** (máquinas). Que tal explorar projetos que unem os dois, como IoT?";
        // Imagem para o resultado neutro
        finalImageSrc = "velmaefred.png"; 
    }

    resultText.innerHTML = suggestion.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    scoresDisplay.innerHTML = `Pontuação: ADS: ${adsScore.toFixed(1)} | Mecatrônica: ${mecScore.toFixed(1)}`;
    
    
    resultImage.src = finalImageSrc;
    resultImage.alt = finalImageSrc.includes('velma') ? "Velma - ADS" : 
                      finalImageSrc.includes('fred') ? "Fred - Mecatrônica" : "Resultado Neutro - Equilíbrio";
}

function restartQuiz() {
    currentQuestionIndex = 0;
    adsScore = 0;
    mecScore = 0;
 
    loadQuestion();
}


window.onload = loadQuestion;