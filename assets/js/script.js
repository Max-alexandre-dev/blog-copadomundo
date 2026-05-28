// ===============================
// CopaBlog 2026 - JavaScript
// ===============================

// Captura elementos principais
const body = document.body;
const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const filterButtons = document.querySelectorAll(".filter-btn");
const newsItems = document.querySelectorAll(".news-item");
const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const formMessage = document.getElementById("formMessage");
const readMoreButtons = document.querySelectorAll(".read-more-btn");

// ===============================
// Tema claro / escuro
// ===============================
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  const isDarkMode = body.classList.contains("dark-mode");

  html.setAttribute("data-bs-theme", isDarkMode ? "dark" : "light");
  themeToggle.setAttribute("aria-label", isDarkMode ? "Ativar tema claro" : "Ativar tema escuro");

  themeToggle.innerHTML = isDarkMode
    ? '<i class="bi bi-sun"></i><span>Claro</span>'
    : '<i class="bi bi-moon-stars"></i><span>Escuro</span>';
});

// ===============================
// Filtro de notícias
// ===============================
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.getAttribute("data-filter");

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    newsItems.forEach((item) => {
      const itemCategory = item.getAttribute("data-category");

      if (selectedCategory === "todos" || selectedCategory === itemCategory) {
        item.style.display = "";

        setTimeout(() => {
          item.style.opacity = "1";
          item.style.transform = "scale(1)";
        }, 50);
      } else {
        item.style.opacity = "0";
        item.style.transform = "scale(0.96)";

        setTimeout(() => {
          item.style.display = "none";
        }, 200);
      }
    });
  });
});

// ===============================
// Modal de resumo das notícias
// ===============================
readMoreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const title = button.getAttribute("data-title");
    const text = button.getAttribute("data-text");

    const modalTitle = document.getElementById("newsModalLabel");
    const modalText = document.getElementById("newsModalText");

    modalTitle.textContent = title;
    modalText.textContent = text;

    const newsModal = bootstrap.Modal.getOrCreateInstance(document.getElementById("newsModal"));
    newsModal.show();
  });
});

// ===============================
// Validação da newsletter
// ===============================
newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (email === "") {
    showMessage("Digite um e-mail antes de cadastrar.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("Digite um e-mail válido. Exemplo: contato@email.com", "error");
    return;
  }

  showMessage("Cadastro realizado com sucesso. Obrigado por acompanhar o CopaBlog.", "success");
  emailInput.value = "";
});

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}

// ===============================
// Botão voltar ao topo
// ===============================
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ===============================
// Fechar menu mobile ao clicar em link
// ===============================
const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.getElementById("menuPrincipal");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navbarCollapse.classList.contains("show")) {
      const collapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse, {
        toggle: false,
      });
      collapse.hide();
    }
  });
});

// ===============================
// Efeito visual simples nos cards
// ===============================
newsItems.forEach((item) => {
  item.style.transition = "0.25s ease";
});
