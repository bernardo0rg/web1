// ==========================
// CONFIG
// ==========================
const offset = 80;

// ==========================
// SCROLL SUAVE COM OFFSET
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    const top = target.offsetTop - offset;

    window.scrollTo({
      top: top,
      behavior: "smooth"
    });
  });
});


// ==========================
// MENU ATIVO (PRECISO)
// ==========================
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("ativo");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("ativo");
    }
  });
});


// ==========================
// ANIMAÇÃO COM DELAY
// ==========================
const elements = document.querySelectorAll('.card, .item, .contato');

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('show');
      }, index * 100);
    }
  });
}, {
  threshold: 0.2
});

elements.forEach(el => observer.observe(el));


// ==========================
// CARRINHO SIMPLES
// ==========================
let carrinho = 0;

// cria contador no menu
const contador = document.createElement("span");
contador.classList.add("contador");
contador.innerText = "0";
document.querySelector(".menu ul").appendChild(contador);


// BOTÃO PEDIR
document.querySelectorAll(".botao").forEach(botao => {
  botao.addEventListener("click", () => {

    carrinho++;

    contador.innerText = carrinho;

    // efeito visual
    contador.classList.add("pulse");

    setTimeout(() => {
      contador.classList.remove("pulse");
    }, 300);

  });
});


// ==========================
// HEADER DINÂMICO
// ==========================
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.background = "#A61E22";
    header.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
  } else {
    header.style.boxShadow = "none";
  }
});


// ==========================
// SCROLL REVEAL EXTRA (BANNER)
// ==========================
window.addEventListener("load", () => {
  document.querySelector(".banner").classList.add("show");
});