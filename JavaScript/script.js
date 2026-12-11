// Whatsapp

const contato = document.getElementById("contatozap");

const telefone = "5534997416772";

contato.addEventListener("click", () => {
    const urlWhatsApp = `https://api.whatsapp.com/send?phone=${telefone}`;

    window.open(urlWhatsApp, "_blank");
});

// E-mail

const botaoCopiarEmail = document.getElementById("copiarEmail");

const meuEmail = "arthurfagundessilva13@gmail.com";

botaoCopiarEmail.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(meuEmail);

        botaoCopiarEmail.textContent = "✉ E-mail copiado!";

        // Voltar ao texto original após 3 segundos
        setTimeout(() => {
            botaoCopiarEmail.textContent = "✉ Copiar e-mail";
        }, 3000);

    } catch (erro) {
        botaoCopiarEmail.textContent = "✉ Erro ao copiar e-mail";
    }
});

// Linkedin

const linkedin = document.getElementById("contatoLinkedin");

const perfilLinkedin = "https://www.linkedin.com/in/arthur-fagundes-aa9245455/";

linkedin.addEventListener("click", () => {
    window.open(perfilLinkedin, "_blank");
});

// GitHub

const github = document.getElementById("githubProjetos");

github.addEventListener("click", (evento) => {
    evento.preventDefault();

    window.open("https://github.com/ArthurFagundes00", "_blank");
});