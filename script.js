const botaoTema = document.querySelector("#botaotema");
const iconeTema = document.querySelector("#iconetema");
const textoBotao = document.querySelector("#textobotao");

botaoTema.addEventListener("click", () => {
    const modoEscuro = document.body.classList.toggle("tema-escuro");

    iconeTema.innerHTML = modoEscuro ? "&#9728;" : "&#9798;";
    textoBotao.textContent = modoEscuro ? "Modo claro" : "Modo escuro";
    botaoTema.setAttribute(
        "aria-label",
        modoEscuro ? "Ativar modo claro" : "Ativar modo escuro"
    );
});