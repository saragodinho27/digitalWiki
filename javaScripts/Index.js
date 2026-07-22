//Remove a trava quando a animação da imagem (botões) termina
const botao1 = document.getElementById('play');
const botao2 = document.getElementById('options');
const botao3 = document.getElementById('quit'); 

const img1 = document.querySelector('.botaoPlay');
const img2 = document.querySelector('.botaoOptions');
const img3 = document.querySelector('.botaoQuit');

img1.addEventListener('animationend', () => {
botao1.classList.remove('bloquearClique');
});

img2.addEventListener('animationend', () => {
botao2.classList.remove('bloquearClique');
});

img3.addEventListener('animationend', () => {
botao3.classList.remove('bloquearClique');
});

//Controla as ações de clique
botao1.addEventListener('click', (evento) => {
if (botao1.classList.contains('bloquearClique')) {
evento.preventDefault(); //Impede o link de abrir se estiver travado
return; 
}
});

botao2.addEventListener('click', (evento) => {
if (botao2.classList.contains('bloquearClique')) {
evento.preventDefault();
return; 
}
});

botao3.addEventListener('click', () => {
if (botao3.classList.contains('bloquearClique')) {
return; 
}
alert("Não acho que você queira sair do circo :D");
});

// Adiciona a classe 'liberado' para ativar o efeito Hover do CSS
img1.addEventListener('animationend', () => {
botao1.classList.add('liberado');
});

img2.addEventListener('animationend', () => {
botao2.classList.add('liberado');
});

img3.addEventListener('animationend', () => {
botao3.classList.add('liberado');
});