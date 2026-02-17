
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

toggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});


function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}


const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
});

sections.forEach(section => {
  observer.observe(section);
});


const typingElement = document.querySelector('.typing');
const text = "Ricardo Alencar"; 
let index = 0;

function typeWriter() {
  if (index < text.length) {
    typingElement.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeWriter, 150);
  }
}

window.addEventListener('load', () => {
  setTimeout(typeWriter, 1000); 
});

const cards = document.querySelectorAll('.card');
cards.forEach((card, index) => {
  setTimeout(() => {
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  }, index * 200);
});

const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const mensagem = document.getElementById('mensagem').value;
  
  const textoWhatsApp = `Olá! Meu nome é ${nome}. Email: ${email}. Mensagem: ${mensagem}`;
  
  const numeroWhatsApp = '82987418693'; 
  
  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(textoWhatsApp)}`;
  window.open(urlWhatsApp, '_blank'); 
  
  form.reset();
});