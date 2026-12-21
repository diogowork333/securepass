
// Selecionar os elementos do HTML
const senha = document.getElementById("senha");
const resultado = document.getElementById("resultado");
const forca = document.getElementById("forca");
const mostrarSenha = document.getElementById("mostrarSenha");
const contador = document.getElementById("contador");
const aviso = document.getElementById("aviso");
const limpar = document.getElementById("limpar");

// Lista demonstrativa de senhas comuns
const senhasComuns = [
    "123456",
    "12345678",
    "123456789",
    "1234567890",
    "password",
    "password123",
    "password123!",
    "admin",
    "admin123",
    "qwerty",
    "qwerty123",
    "senha123",
    "senha123!",
    "111111",
    "abc123"
];

// Função principal de análise
function analisarSenha() {

    const valor = senha.value;
    let pontos = 0;

    contador.textContent = "Caracteres: " + valor.length;

    aviso.textContent = "";

    // Critérios de composição
    const criterios = {
        comprimento: valor.length >= 12,
        maiuscula: /[A-Z]/.test(valor),
        minuscula: /[a-z]/.test(valor),
        numero: /[0-9]/.test(valor),
        especial: /[^a-zA-Z0-9\s]/.test(valor)
    };

    // Verificar cada critério
    for (const criterio in criterios) {

        const elemento = document.getElementById(criterio);

        if (criterios[criterio]) {
            elemento.classList.add("valido");
            pontos++;
        } else {
            elemento.classList.remove("valido");
        }
    }

    // Identificar senhas comuns
    const senhaComum = senhasComuns.includes(
        valor.toLowerCase()
    );

    // Identificar sequências previsíveis
    const previsivel =
        /123456|654321|qwerty|abcdef|(.)\1{3,}/i.test(valor);

    // Campo vazio
    if (valor.length === 0) {

        resultado.textContent = "Aguardando senha...";
        resultado.style.color = "#94a3b8";
        forca.style.width = "0%";
        return;
    }

    // Classificar senhas comuns ou previsíveis
    if (senhaComum || previsivel) {

        resultado.textContent = "Senha previsível";
        resultado.style.color = "#ef4444";

        forca.style.width = "20%";
        forca.style.backgroundColor = "#ef4444";

        aviso.textContent =
            "Atenção: evite senhas comuns e padrões previsíveis.";

        aviso.style.color = "#ef4444";

        return;
    }

    // Atualizar barra de avaliação
    forca.style.width = (pontos / 5) * 100 + "%";

    // Classificação educacional
    if (valor.length < 8 || pontos <= 2) {

        resultado.textContent = "Senha fraca";
        resultado.style.color = "#ef4444";
        forca.style.backgroundColor = "#ef4444";

    } else if (pontos <= 4) {

        resultado.textContent = "Senha moderada";
        resultado.style.color = "#eab308";
        forca.style.backgroundColor = "#eab308";

    } else {

        resultado.textContent = "Atende a todos os critérios";
        resultado.style.color = "#22c55e";
        forca.style.backgroundColor = "#22c55e";
    }
}

// Analisar enquanto o usuário digita
senha.addEventListener("input", analisarSenha);

// Mostrar ou ocultar senha
mostrarSenha.addEventListener("click", function () {

    if (senha.type === "password") {

        senha.type = "text";
        mostrarSenha.textContent = "Ocultar senha";

    } else {

        senha.type = "password";
        mostrarSenha.textContent = "Mostrar senha";
    }
});

// Limpar o campo
limpar.addEventListener("click", function () {

    senha.value = "";
    senha.type = "password";
    mostrarSenha.textContent = "Mostrar senha";

    analisarSenha();

    senha.focus();
});

// Inicializar o sistema
analisarSenha();
