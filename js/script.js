document.addEventListener("DOMContentLoaded", function () {

    var form = document.getElementById("formulario-contato");
    if (!form) return;

    var modal = document.getElementById("modal-formulario");
    var botaoFechar = document.getElementById("fechar-modal");

    var focoAnterior = null;

    function abrirModal(mensagem) {
        focoAnterior = document.activeElement;
        document.getElementById("modal-texto").textContent = mensagem;
        modal.style.display = "flex";
        botaoFechar.focus();
    }

    function fecharModal() {
        modal.style.display = "none";
        if (focoAnterior) focoAnterior.focus();
    }

    botaoFechar.addEventListener("click", fecharModal);

    modal.addEventListener("click", function (evento) {
        if (evento.target === modal) fecharModal();
    });

    document.addEventListener("keydown", function (evento) {
        if (modal.style.display !== "flex") return;
        if (evento.key === "Escape") fecharModal();
        if (evento.key === "Tab") {
            evento.preventDefault();
            botaoFechar.focus();
        }
    });

    form.addEventListener("submit", function (evento) {
        evento.preventDefault();

        var nome = document.getElementById("nome").value.trim();
        var email = document.getElementById("email").value.trim();
        var mensagem = document.getElementById("mensagem").value.trim();

        if (nome === "" || email === "" || mensagem === "") {
            abrirModal("Por favor, preencha todos os campos obrigatórios marcados com *.");
            return;
        }

        var padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!padraoEmail.test(email)) {
            abrirModal("Informe um e-mail válido.");
            return;
        }

        abrirModal("Dados válidos! Este site é uma demonstração e não tem servidor, então a mensagem não foi enviada. Para falar com a empresa, use o telefone ou o e-mail desta página.");
        form.reset();
    });
});
