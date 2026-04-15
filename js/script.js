document.addEventListener("DOMContentLoaded", function () {

    var form = document.getElementById("formulario-contato");
    if (!form) return;

    function abrirModal(mensagem) {
        var modal = document.getElementById("modal-formulario");
        var textoModal = document.getElementById("modal-texto");
        textoModal.textContent = mensagem;
        modal.style.display = "flex";
    }

    document.getElementById("fechar-modal").addEventListener("click", function () {
        document.getElementById("modal-formulario").style.display = "none";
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

        abrirModal("Formulário enviado com sucesso!");
        form.reset();
    });
});
