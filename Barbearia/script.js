document.addEventListener("DOMContentLoaded", () => {
    const formContato = document.querySelector("form");
    if (formContato) {
        formContato.addEventListener("submit", (event) => {
            event.preventDefault();
            const nome = document.querySelector("#nomesobrenome").value.trim();
            const email = document.querySelector("#email").value.trim();
            const mensagem = document.querySelector("#mensagem").value.trim();

            if (!nome || !email || !mensagem) {
                alert("Por Favor, preencha todos os campos")
                return;
            }

            alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi enviada com sucesso.`);
            formContato.reset();

        });
    }
})