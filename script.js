const WHATSAPP_NUMBER_RAW = "5519996634393";

const PRODUCTS_DATA = {
  aquecimento: {
    title: "Aquecimento e Revestimento",
    image: "assets/diagrama-linha.png",
    description:
      "Soluções de aquecimento por indução para processos de recozimento e revestimento de aço, incluindo galvanização, galvannealing, estanhamento e secagem de revestimentos. Potes de Revestimento e Fornos Fusores. Tecnologia voltada à eficiência e à produtividade das linhas industriais."
  },
  laminacao: {
    title: "Laminação IMZ",
    image: "assets/prod-laminacao.png",
    description:
      "Sistemas de aquecimento e reaquecimento por Indução “multizone” para barras e placas antes da para processos de Laminação e Lingotamento Contínuo. Permitem maior uniformidade de temperatura, controle do processo, melhor qualidade do produto final, e redução de formação de carepa"
  },
  fusao: {
    title: "Fusão de Cátodo de Zinco",
    image: "assets/prod-fusao-zinco.png",
    description:
      "Soluções de Fusão por Indução para cátodos de zinco para atender as diversas necessidades de produção. Aplicadas a processos de produção de lingotes de Zinco com excelente controle e eficiência na operação."
  },
  tempera: {
    title: "Têmpera de Cilindro",
    image: "assets/prod-tempera.png",
    description:
      "Sistemas de aquecimento por indução para tratamento térmico de cilindros utilizados em laminadores. O processo promove o endurecimento superficial do material, aumentando sua resistência ao desgaste e contribuindo para maior vida útil dos cilindros."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initProductCards();
  initFaq();
  initWhatsAppAndForm();
  initSocialLinksChoice();
});

/* =========================================================
   1. PRODUCT CARDS (hover shows description, click opens panel)
========================================================= */
let currentProductId = null;

function initProductCards() {
  const cards = document.querySelectorAll(".product-card");
  const drawer = document.getElementById("productDetailDrawer");
  const detailImg = document.getElementById("detailProductImg");
  const detailTitle = document.getElementById("detailProductTitle");
  const detailDesc = document.getElementById("detailProductDesc");
  const closeBtn = document.getElementById("closeDetailBtn");
  const detailQuoteBtn = document.getElementById("detailQuoteBtn");
  const detailFormScrollBtn = document.getElementById("detailFormScrollBtn");

  // Fill the hover overlay of each card with its description
  cards.forEach((card) => {
    const data = PRODUCTS_DATA[card.dataset.productId];
    const overlay = card.querySelector(".product-card-overlay");
    if (data && overlay) overlay.textContent = data.description;
  });

  function setActive(productId) {
    cards.forEach((card) => {
      const isMatch = card.dataset.productId === productId;
      card.classList.toggle("active", isMatch);
      card.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
  }

  function openDrawer(productId) {
    const data = PRODUCTS_DATA[productId];
    if (!data) return;
    const wasOpen = !drawer.hasAttribute("hidden");
    currentProductId = productId;
    setActive(productId);

    detailImg.src = data.image;
    detailImg.alt = data.title;
    detailTitle.textContent = data.title;
    detailDesc.textContent = data.description;
    drawer.removeAttribute("hidden");

    if (!wasOpen) drawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function closeDrawer() {
    drawer.setAttribute("hidden", "");
    setActive(null);
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.productId;
      if (currentProductId === id && !drawer.hasAttribute("hidden")) {
        closeDrawer();
      } else {
        openDrawer(id);
      }
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      const openCard = document.querySelector(".product-card.active");
      closeDrawer();
      if (openCard) openCard.focus();
    });
  }

  document.addEventListener("keydown", (e) => {
    const modalOpen = !document.getElementById("socialModal")?.hasAttribute("hidden");
    if (e.key === "Escape" && !modalOpen && !drawer.hasAttribute("hidden")) {
      closeDrawer();
    }
  });

  if (detailQuoteBtn) {
    detailQuoteBtn.addEventListener("click", () => {
      const data = PRODUCTS_DATA[currentProductId];
      const msg = [
        `Olá! Vim pelo site da *Inductotherm Group Brasil*.`,
        `Gostaria de solicitar um orçamento / falar com um especialista sobre a solução:`,
        `*${data ? data.title : "Long Products"}*`
      ].join("\n");
      openWhatsAppDirect(msg);
    });
  }

  if (detailFormScrollBtn) {
    detailFormScrollBtn.addEventListener("click", () => {
      const interestInput = document.getElementById("productInterest");
      const data = PRODUCTS_DATA[currentProductId];
      if (interestInput && data && !interestInput.value.trim()) {
        interestInput.value = data.title;
      }
    });
  }
}

/* =========================================================
   2. FAQ (hover shows the answer, click keeps it open)
========================================================= */
function initFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
}

/* =========================================================
   3. WHATSAPP & FORM SUBMISSION
========================================================= */
function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

function openWhatsAppDirect(message) {
  window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

function initWhatsAppAndForm() {
  const triggers = document.querySelectorAll("[data-whatsapp-trigger]");
  const form = document.getElementById("discoveryForm");

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const context = btn.dataset.context || "Solicitação de Orçamento";
      const message = [
        `Olá! Vim pelo site da *Inductotherm Group Brasil*.`,
        `Assunto: *${context}*`,
        `Gostaria de falar com um especialista e solicitar um orçamento.`
      ].join("\n");

      openWhatsAppDirect(message);
    });
  });

  if (!form) return;

  const requiredFields = [
    { id: "companyName", empty: "Informe o nome da empresa." },
    { id: "personRole", empty: "Informe seu nome e cargo." },
    {
      id: "workEmail",
      empty: "Informe seu e-mail profissional.",
      invalid: "Digite um e-mail válido (ex.: nome@empresa.com.br)."
    }
  ];

  function validateField(field) {
    const input = document.getElementById(field.id);
    const errorEl = document.getElementById(`${field.id}Error`);
    const value = input.value.trim();
    let message = "";
    if (!value) {
      message = field.empty;
    } else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      message = field.invalid;
    }
    input.setAttribute("aria-invalid", message ? "true" : "false");
    input.classList.toggle("is-invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
    return !message;
  }

  requiredFields.forEach((field) => {
    const input = document.getElementById(field.id);
    // Re-validate while typing only after the field was flagged
    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) validateField(field);
    });
    input.addEventListener("blur", () => {
      if (input.value.trim()) validateField(field);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const invalid = requiredFields.filter((field) => !validateField(field));
    if (invalid.length) {
      document.getElementById(invalid[0].id).focus();
      showToast("Preencha os campos obrigatórios para enviar.");
      return;
    }

    const value = (id) => document.getElementById(id).value.trim();
    const message = [
      `Olá! Gostaria de solicitar um orçamento com um especialista da *Inductotherm Group Brasil*.`,
      `• *Empresa:* ${value("companyName")}`,
      `• *Nome e Cargo:* ${value("personRole")}`,
      `• *E-mail:* ${value("workEmail")}`,
      `• *Produto de interesse:* ${value("productInterest") || "Não informado"}`
    ].join("\n");

    openWhatsAppDirect(message);
  });
}

/* =========================================================
   4. SOCIAL MEDIA CHOICE MODAL (COPY NAME OR OPEN LINK)
========================================================= */
function initSocialLinksChoice() {
  const socialBtns = document.querySelectorAll(".social-link-btn");
  const modal = document.getElementById("socialModal");
  const closeBtn = document.getElementById("closeSocialModal");
  const badgeEl = document.getElementById("socialModalBadge");
  const titleEl = document.getElementById("socialModalTitle");
  const profileNameEl = document.getElementById("socialProfileName");
  const copyBtn = document.getElementById("copySocialNameBtn");
  const copyBtnText = document.getElementById("copySocialBtnText");
  const openLinkBtn = document.getElementById("openSocialLinkBtn");

  let activeSocialName = "";
  let lastTrigger = null;

  function closeModal() {
    if (!modal || modal.hasAttribute("hidden")) return;
    modal.setAttribute("hidden", "");
    modal.setAttribute("aria-hidden", "true");
    if (lastTrigger) lastTrigger.focus();
  }

  socialBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const network = btn.dataset.socialNetwork;
      const name = btn.dataset.socialName;

      activeSocialName = name;
      badgeEl.textContent = network;
      titleEl.textContent = `Você quer copiar o nome ou abrir o link do ${network}?`;
      profileNameEl.textContent = name;
      copyBtnText.textContent = `Copiar "${name}"`;
      openLinkBtn.href = btn.dataset.socialUrl;

      lastTrigger = btn;
      modal.removeAttribute("hidden");
      modal.setAttribute("aria-hidden", "false");
      if (closeBtn) closeBtn.focus();
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      if (!activeSocialName) return;
      copyTextToClipboard(activeSocialName, `Nome "${activeSocialName}" copiado para a área de transferência!`);
    });
  }

  if (openLinkBtn) openLinkBtn.addEventListener("click", closeModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

/* =========================================================
   5. CLIPBOARD & TOAST HELPERS
========================================================= */
function copyTextToClipboard(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(successMsg))
      .catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.style.position = "fixed";
  temp.style.opacity = "0";
  document.body.appendChild(temp);
  temp.select();
  try {
    document.execCommand("copy");
    showToast(successMsg);
  } catch (err) {
    showToast(`Copie manualmente: ${text}`);
  }
  document.body.removeChild(temp);
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;
  toast.textContent = message;
  toast.removeAttribute("hidden");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.setAttribute("hidden", "");
  }, 3400);
}
