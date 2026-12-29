const elementoAno = document.getElementById('ano');
const anoAtual = new Date().getFullYear();
elementoAno.textContent = anoAtual;



const botaoMenu = document.getElementById('botao-menu');
const nav = document.querySelector('nav ul');

botaoMenu.addEventListener('click', () => {
  nav.classList.toggle('aberto');
});