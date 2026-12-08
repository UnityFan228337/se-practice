(function () {
  "use strict";

  const translations = {
    en: {
      navAbout: "About", navSkills: "Skills", navProjects: "Projects", navExperience: "Experience", navContacts: "Contacts",
      heroEyebrow: "Personal portfolio", heroTitle: "Yaroslav",
      heroLead: "Software engineering student interested in clear interfaces and useful web projects.",
      viewProjects: "View projects", downloadResume: "Download resume",
      sectionAbout: "About Me", aboutTitle: "Learning through practical software projects",
      aboutText: "I am a software engineering student at KBTU. I use personal and study projects to improve my HTML, CSS, JavaScript, Git, and teamwork skills.",
      educationLabel: "Education", educationValue: "KBTU", focusLabel: "Focus", focusValue: "Software engineering",
      skillsTitle: "Technical foundations", projectsTitle: "GitHub projects", filterAll: "All",
      projectOneTitle: "se-practice", projectOneText: "A software engineering practice repository containing this portfolio project and course assignments.",
      projectTwoTitle: "Practice", projectTwoText: "A practice repository for Python and SQL programming exercises created for PP2 coursework.",
      openGithub: "Open on GitHub", viewProject: "View project", experienceTitle: "Education and experience",
      timelineOneTitle: "Software Engineering Study", timelineOneText: "Study at KBTU and practical web development assignments.",
      timelineTwoTitle: "Kazakhtelecom Internship", timelineTwoText: "Internship experience at Kazakhtelecom.",
      contactsTitle: "Get in touch", emailLink: "E-mail", nameLabel: "Name", emailLabel: "E-mail", messageLabel: "Message",
      sendMessage: "Send message", projectDetails: "Project details",
      requiredField: "This field is required.", invalidEmail: "Enter a valid e-mail address.",
      formSuccess: "Validation passed. This static demo is not configured to deliver messages yet.",
      menuLabel: "Menu", pageTitle: "Yaroslav - Personal Portfolio", pageDescription: "Personal portfolio for Yaroslav"
    },
    ru: {
      navAbout: "Обо мне", navSkills: "Навыки", navProjects: "Проекты", navExperience: "Опыт", navContacts: "Контакты",
      heroEyebrow: "Личное портфолио", heroTitle: "Ярослав",
      heroLead: "Студент software engineering, интересующийся понятными интерфейсами и полезными веб-проектами.",
      viewProjects: "Смотреть проекты", downloadResume: "Скачать резюме",
      sectionAbout: "Обо мне", aboutTitle: "Обучение через практические проекты",
      aboutText: "Я студент software engineering в KBTU. На личных и учебных проектах развиваю навыки HTML, CSS, JavaScript, Git и командной работы.",
      educationLabel: "Образование", educationValue: "KBTU", focusLabel: "Направление", focusValue: "Software engineering",
      skillsTitle: "Техническая база", projectsTitle: "Проекты на GitHub", filterAll: "Все",
      projectOneTitle: "se-practice", projectOneText: "Репозиторий практики по software engineering с этим портфолио и учебными заданиями.",
      projectTwoTitle: "Practice", projectTwoText: "Репозиторий практики по Python и SQL для курса PP2 и программных упражнений.",
      openGithub: "Открыть на GitHub", viewProject: "Посмотреть проект", experienceTitle: "Образование и опыт",
      timelineOneTitle: "Изучение software engineering", timelineOneText: "Обучение в KBTU и практические задания по веб-разработке.",
      timelineTwoTitle: "Стажировка в Казахтелеком", timelineTwoText: "Опыт стажировки в Казахтелеком.",
      contactsTitle: "Связаться со мной", emailLink: "Электронная почта", nameLabel: "Имя", emailLabel: "Электронная почта", messageLabel: "Сообщение",
      sendMessage: "Отправить сообщение", projectDetails: "Подробнее о проекте",
      requiredField: "Это поле обязательно.", invalidEmail: "Введите корректный адрес электронной почты.",
      formSuccess: "Проверка пройдена. Этот статический сайт пока не настроен для доставки сообщений.",
      menuLabel: "Меню", pageTitle: "Ярослав — Личное портфолио", pageDescription: "Личное портфолио Ярослава"
    },
    kk: {
      navAbout: "Мен туралы", navSkills: "Дағдылар", navProjects: "Жобалар", navExperience: "Тәжірибе", navContacts: "Байланыс",
      heroEyebrow: "Жеке портфолио", heroTitle: "Ярослав",
      heroLead: "Түсінікті интерфейстер мен пайдалы веб-жобаларға қызығатын software engineering студенті.",
      viewProjects: "Жобаларды көру", downloadResume: "Резюмені жүктеу",
      sectionAbout: "Мен туралы", aboutTitle: "Практикалық жобалар арқылы оқу",
      aboutText: "Мен KBTU-де software engineering мамандығының студентімін. Жеке және оқу жобаларында HTML, CSS, JavaScript, Git және командалық жұмыс дағдыларын дамытамын.",
      educationLabel: "Білім", educationValue: "KBTU", focusLabel: "Бағыт", focusValue: "Software engineering",
      skillsTitle: "Техникалық негіздер", projectsTitle: "GitHub жобалары", filterAll: "Барлығы",
      projectOneTitle: "se-practice", projectOneText: "Бұл портфолио мен оқу тапсырмалары қамтылған software engineering практика репозиториі.",
      projectTwoTitle: "Practice", projectTwoText: "PP2 курсы мен Python және SQL программалау жаттығуларына арналған практика репозиториі.",
      openGithub: "GitHub-та ашу", viewProject: "Жобаны көру", experienceTitle: "Білім және тәжірибе",
      timelineOneTitle: "Software engineering оқу", timelineOneText: "KBTU бағдарламасын және практикалық веб-жобаларды оқу.",
      timelineTwoTitle: "Қазахтелеком стажировкасы", timelineTwoText: "Қазахтелеком компаниясындағы стажировка тәжірибесі.",
      contactsTitle: "Байланыс", emailLink: "Электрондық пошта", nameLabel: "Аты", emailLabel: "Электрондық пошта", messageLabel: "Хабарлама",
      sendMessage: "Хабарлама жіберу", projectDetails: "Жоба туралы",
      requiredField: "Бұл өріс міндетті.", invalidEmail: "Дұрыс электрондық пошта енгізіңіз.",
      formSuccess: "Тексеруден өтті. Бұл статикалық сайтқа хабарламаларды жеткізу әлі бапталмаған.",
      menuLabel: "Мәзір", pageTitle: "Ярослав — Жеке портфолио", pageDescription: "Ярославтың жеке портфолиосы"
    }
  };

  const projectDetails = {
    "se-practice": { title: { en: "se-practice", ru: "se-practice", kk: "se-practice" }, description: { en: "A software engineering practice repository with the personal portfolio and course assignments.", ru: "Репозиторий практики по software engineering с личным портфолио и учебными заданиями.", kk: "Жеке портфолио мен оқу тапсырмалары бар software engineering практика репозиториі." } },
    practice: { title: { en: "Practice", ru: "Practice", kk: "Practice" }, description: { en: "A Python and SQL practice repository created for PP2 coursework and programming exercises.", ru: "Репозиторий практики по Python и SQL для курса PP2 и программных упражнений.", kk: "PP2 курсы мен Python және SQL программалау жаттығуларына арналған практика репозиториі." } }
  };

  function applyLanguage(lang) {
    const dictionary = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.title = dictionary.pageTitle;
    document.querySelector('meta[name="description"]').setAttribute("content", dictionary.pageDescription);
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.textContent = dictionary[key];
    });
    document.querySelectorAll(".language-button").forEach(function (button) {
      const active = button.dataset.lang === lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("portfolio-language", lang); } catch (error) {}
  }

  let initialLanguage = "en";
  try { initialLanguage = localStorage.getItem("portfolio-language") || "en"; } catch (error) {}
  if (!translations[initialLanguage]) initialLanguage = "en";
  applyLanguage(initialLanguage);

  document.querySelectorAll(".language-button").forEach(function (button) {
    button.addEventListener("click", function () { applyLanguage(button.dataset.lang); });
  });

  const menuButton = document.querySelector(".menu-button");
  const menu = document.querySelector(".nav-links");
  menuButton.addEventListener("click", function () {
    const open = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll(".filter-button").forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.dataset.filter;
      document.querySelectorAll(".filter-button").forEach(function (item) {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll(".project-card").forEach(function (card) {
        card.classList.toggle("hidden", filter !== "all" && !card.dataset.category.split(" ").includes(filter));
      });
    });
  });

  const dialog = document.getElementById("project-dialog");
  document.querySelectorAll(".project-preview").forEach(function (button) {
    button.addEventListener("click", function () {
      const data = projectDetails[button.dataset.project];
      const lang = document.documentElement.lang;
      document.getElementById("dialog-title").textContent = data.title[lang];
      document.getElementById("dialog-description").textContent = data.description[lang];
      dialog.showModal();
    });
  });
  document.querySelector(".dialog-close").addEventListener("click", function () { dialog.close(); });

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = form.elements.name;
    const email = form.elements.email;
    const message = form.elements.message;
    let valid = true;
    [name, email, message].forEach(function (field) {
      const invalid = !field.value.trim();
      field.setAttribute("aria-invalid", String(invalid));
      if (invalid) valid = false;
    });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.setAttribute("aria-invalid", "true");
      valid = false;
    }
    if (!valid) {
      status.className = "form-status";
      status.textContent = translations[document.documentElement.lang].requiredField;
      return;
    }
    status.className = "form-status success";
    status.textContent = translations[document.documentElement.lang].formSuccess;
  });

  const observer = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach(function (element) {
    if (observer) observer.observe(element); else element.classList.add("visible");
  });

  document.getElementById("year").textContent = String(new Date().getFullYear());
})();
