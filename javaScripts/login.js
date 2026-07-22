const form = document.querySelector('.tela-form');
const mensagem = document.querySelector('.mensagem-ja-entrou');
const inputName = document.querySelector('#inputname');
const inputPassword = document.querySelector('#inputpassword');

// Verifica quando a página abre
if (localStorage.getItem('cadastrado') === 'true') {
    form.style.display = 'none';
    mensagem.style.display = 'block';
} else {
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (
            inputName.value.trim() === "" ||
            inputPassword.value.trim() === ""
        ) {
            alert("Por favor, preencha os campos com qualquer dado antes de cadastrar!");
            return;
        }

        localStorage.setItem('cadastrado', 'true');

        alert("Opa, seu cadastro tá feito! Redirecionando...");
        window.location.href = "./index.html";
    });
}