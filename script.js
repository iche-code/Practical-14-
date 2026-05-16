// =====================
// МАСИВ ПРОЄКТІВ
// =====================

const projects = [
  {
    title: "Практична 1",
    description: "Опанувати структуру HTML5 та семантичні теги",
    image: "https://via.placeholder.com/200.webp"
  },

  {
    title: "Практична 2",
    description: "Навчитися правильно структурувати контент",
    image: "https://via.placeholder.com/200.webp"
  },

  {
    title: "Практична 3",
    description: "Навчитися працювати із зовнішнім CSS",
    image: "https://via.placeholder.com/200.webp"
  },

  {
    title: "Практична 4",
    description: "Освоїти сучасну модель вирівнювання",
    image: "https://via.placeholder.com/200.webp"
  },

  {
    title: "Практична 5",
    description: "Навчитися створювати компонентну структуру",
    image: "https://via.placeholder.com/200.webp"
  },

  {
    title: "Практична 6",
    description: "Реалізувати mobile-first підхід",
    image: "https://via.placeholder.com/200.webp"
  },

  {
    title: "Практична 7",
    description: "Сформувати єдиний візуальний стиль",
    image: "https://via.placeholder.com/200.webp"
  },


  {
    title: "Практична 8",
    description: "Форма Contact",
    image: "https://via.placeholder.com/200.webp"
  },


  {
    title: "Практична 9",
    description: "Підключення JavaScript",
    image: "https://via.placeholder.com/200.webp"
  },

 {
    title: "Практична 10",
    description: "Темна / світла тема",
    image: "https://via.placeholder.com/200.webp"
  },

 {
    title: "Практична 11",
    description: "Динамічне генерування проєктів",
    image: "https://via.placeholder.com/200.webp"
  },


 {
    title: "Практична 12",
    description: "Анімації та мікровзаємодії",
    image: "https://via.placeholder.com/200.webp"
  },

 {
    title: "Практична 13",
    description: "SEO-оптимізація",
    image: "https://via.placeholder.com/200.webp"
  },

{
    title: "Практична 14",
    description: "Git та деплой",
    image: "https://via.placeholder.com/200.webp"
  },
];

// =====================
// ГЕНЕРАЦІЯ КАРТОК
// =====================

const projectsContainer = document.querySelector('#projects');

projects.forEach(project => {

  const card = document.createElement('div');

  card.classList.add('card');

  card.innerHTML = `
    <img src="${project.image}" alt="${project.title}" loading="lazy">
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <button>Відкрити</button>
  `;

  projectsContainer.appendChild(card);

});

// =====================
// ЗМІНА HERO ТЕКСТУ
// =====================

const hero = document.querySelector('#hero');

const changeTextBtn = document.querySelector('#changeTextBtn');

changeTextBtn.addEventListener('click', () => {

  hero.textContent = "Текст змінено через JavaScript!";

  console.log("Кнопку натиснуто!");

});

// =====================
// TOGGLE ТЕМИ
// =====================

const toggleBtn = document.querySelector('#themeToggle');

// перевірка localStorage
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
  document.body.classList.add('light');
}

// зміна теми
toggleBtn.addEventListener('click', () => {

  document.body.classList.toggle('light');

  // збереження теми
  if (document.body.classList.contains('light')) {

    localStorage.setItem('theme', 'light');

  } else {

    localStorage.setItem('theme', 'dark');

  }

  console.log("Тема змінена");

});

// =====================
// SCROLL ANIMATION
// =====================

const fadeElements = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {

  fadeElements.forEach(element => {

    const elementTop = element.getBoundingClientRect().top;

    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {

      element.classList.add('show');

    }

  });

});