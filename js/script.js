// --- 1. CONTROLE DO MENU LATERAL (MODAL) ---
const btnAbrirMenu = document.getElementById('btn-abrir-menu');
const btnFecharMenu = document.getElementById('btn-fechar-menu');
const menuLateral = document.getElementById('menu-lateral');
const modalOverlay = document.getElementById('modal-overlay');
const linksMenuLateral = document.querySelectorAll('.menu-lateral-links a');

function abrirMenu() {
    menuLateral.classList.add('aberto');
    modalOverlay.classList.add('ativo');
}

function fecharMenu() {
    menuLateral.classList.remove('aberto');
    modalOverlay.classList.remove('ativo');
}

btnAbrirMenu.addEventListener('click', abrirMenu);
btnFecharMenu.addEventListener('click', fecharMenu);
modalOverlay.addEventListener('click', fecharMenu); // Fecha ao clicar fora (no fundo escuro)

// Fecha o menu automaticamente ao clicar em algum link interno
linksMenuLateral.forEach(link => {
    link.addEventListener('click', fecharMenu);
});

// Fecha ao apertar a tecla ESC
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menuLateral.classList.contains('aberto')) {
        fecharMenu();
    }
});

// --- 2. CONTROLE DO BOTÃO VOLTAR AO TOPO ---
const btnTopo = document.getElementById('btn-topo');

window.addEventListener('scroll', () => {
    // Aparece após rolar 300px para baixo
    if (window.scrollY > 300) {
        btnTopo.classList.add('visivel');
    } else {
        btnTopo.classList.remove('visivel');
    }
});

btnTopo.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});