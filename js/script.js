// ===== MENU ATIVO AO ROLAR =====
const linksMenu = document.querySelectorAll('nav a');
const secoes = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let secaoAtual = '';

    secoes.forEach((secao) => {
        const topo = secao.offsetTop;
        const alturaTela = window.innerHeight;

        if (window.scrollY >= topo - alturaTela / 3) {
            secaoAtual = secao.getAttribute('id');
        }
    });

    linksMenu.forEach((link) => {
        link.classList.remove('ativo');
        if (link.getAttribute('href') === `#${secaoAtual}`) {
            link.classList.add('ativo');
        }
    });
});

// ===== ANIMAÇÃO DE ENTRADA =====
const elementosParaRevelar = document.querySelectorAll('section, .habilidade-card, .projeto-card, .formacao-item');

elementosParaRevelar.forEach((el) => {
    el.classList.add('revelar');
});

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.15
});

elementosParaRevelar.forEach((el) => {
    observador.observe(el);
}); 