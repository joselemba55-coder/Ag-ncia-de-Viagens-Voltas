const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// Seleciona todas as imagens do slider
const slides = document.querySelectorAll('.slide');

// Seleciona o container das bolinhas
const dotsContainer = document.querySelector('.dots');

// Variável que guarda o slide atual
let currentSlide = 0;

// Função para mostrar o slide ativo
function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        slide.classList.remove('zoom');

        if (i === index) {
            slide.classList.add('active');
            slide.classList.add('zoom');
        }
    });

    updateDots(index);
}

// Função para criar as bolinhas dinamicamente
function createDots() {
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');

        if (index === 0) {
            dot.classList.add('active');
        }

        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });

        dotsContainer.appendChild(dot);
    });
}

// Atualiza a bolinha ativa
function updateDots(index) {
    const dots = document.querySelectorAll('.dot');

    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
}

// Avança automaticamente os slides
function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// Cria as bolinhas
createDots();

// Inicia o slider automático
setInterval(nextSlide, 5000);


const btnTop = document.getElementById("btnTop");

// Mostrar botão quando rolar a página
window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        btnTop.style.display = "flex";
    } else {
        btnTop.style.display = "none";
    }
});

// Voltar ao topo suavemente
btnTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});