// Ganti nomor berikut dengan nomor WhatsApp Yanti (format internasional tanpa + atau spasi).
// Contoh Indonesia: 6281234567890
const WHATSAPP_NUMBER = "628xxxxxxxxxx";
const WHATSAPP_MESSAGE = "Halo Bu Yanti, saya ingin bertanya mengenai les online. Boleh minta informasi jadwal dan biaya les?";

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
document.getElementById("year").textContent = new Date().getFullYear();
