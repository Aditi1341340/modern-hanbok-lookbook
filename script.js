const htmlEl = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const flipCards = document.querySelectorAll(".flip-card");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeLightboxBtn = document.getElementById("close-lightbox");

// Dark / Light mode toggle
themeToggle.addEventListener("click", () => {
  const isDark = htmlEl.getAttribute("data-theme") === "dark";
  htmlEl.setAttribute("data-theme", isDark ? "light" : "dark");
  themeToggle.textContent = isDark ? "Dark Runway" : "Light Gallery";
});

// 3D Flip card on click (ignore clicks on the Zoom button)
flipCards.forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.closest(".zoom-btn")) return;
    card.classList.toggle("flipped");
  });
});

// Lightbox zoom
document.querySelectorAll(".zoom-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    lightboxImg.src = btn.dataset.src;
    lightboxCaption.textContent = btn.dataset.title;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

closeLightboxBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});