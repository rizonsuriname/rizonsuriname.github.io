/* Configure the WhatsApp number below using international format, digits only.
   For Suriname, include country code 597, e.g. 597XXXXXXXX. Do not include +, spaces or dashes. */
const WHATSAPP_NUMBER = "5978419271";
const DEFAULT_MESSAGE = "Hallo Rizon Suriname, ik wil graag meer informatie ontvangen.";

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 4200);
}

function buildWhatsAppUrl(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (!number || number.includes("XXXXXXXX") || number.length < 8) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message || DEFAULT_MESSAGE)}`;
}

document.querySelectorAll(".wa-link").forEach((link) => {
  const message = link.dataset.message || DEFAULT_MESSAGE;
  const url = buildWhatsAppUrl(message);
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "#contact";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Het WhatsApp-nummer moet nog worden ingesteld in script.js (WHATSAPP_NUMBER)." );
    });
  }
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Menu sluiten" : "Menu openen");
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Menu openen");
    });
  });
}

document.querySelectorAll(".faq-list details").forEach((item) => {
  const marker = item.querySelector("summary span");
  if (!marker) {
    const span = document.createElement("span");
    span.textContent = "+";
    item.querySelector("summary").appendChild(span);
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
