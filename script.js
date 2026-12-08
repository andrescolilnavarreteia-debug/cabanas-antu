// Configuración centralizada de WhatsApp (solo cambiar aquí si cambia el número)
const WHATSAPP_NUMBER = "56938981998";

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
}

document.addEventListener("DOMContentLoaded", () => {
  // Año actual en footer
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Navbar sombra al hacer scroll
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }
  });

  // Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle?.addEventListener("click", () => {
    navLinks?.classList.toggle("open");
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Fechas por defecto en el cotizador rápido (hoy + 1 día y + 3 días)
  const checkinInput = document.getElementById("qbCheckin");
  const checkoutInput = document.getElementById("qbCheckout");
  if (checkinInput && checkoutInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const checkout = new Date(today);
    checkout.setDate(today.getDate() + 3);

    const toISO = (d) => d.toISOString().split("T")[0];
    checkinInput.min = toISO(today);
    checkinInput.value = toISO(tomorrow);
    checkoutInput.min = toISO(tomorrow);
    checkoutInput.value = toISO(checkout);

    checkinInput.addEventListener("change", () => {
      if (checkoutInput.value <= checkinInput.value) {
        const next = new Date(checkinInput.value);
        next.setDate(next.getDate() + 1);
        checkoutInput.value = toISO(next);
      }
      checkoutInput.min = checkinInput.value;
    });
  }

  // Envío del cotizador rápido a WhatsApp
  const quickBookForm = document.getElementById("quickBookForm");
  quickBookForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const checkin = checkinInput?.value || "";
    const checkout = checkoutInput?.value || "";
    const guests = document.getElementById("qbGuests")?.value || "3 personas";

    const msg =
      `Hola Cabañas Antü, quisiera consultar disponibilidad:\n` +
      `• Llegada: ${checkin}\n` +
      `• Salida: ${checkout}\n` +
      `• Cantidad: ${guests}\n` +
      `¡Gracias!`;
    openWhatsApp(msg);
  });

  // Envío del formulario de contacto a WhatsApp
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cfName")?.value.trim() || "Cliente";
    const people = document.getElementById("cfPeople")?.value || "3 personas";
    const dates = document.getElementById("cfDates")?.value.trim() || "Por definir";
    const note = document.getElementById("cfMessage")?.value.trim();

    let msg =
      `Hola Cabañas Antü, soy ${name}.\n` +
      `• Personas: ${people}\n` +
      `• Fechas: ${dates}`;
    if (note) msg += `\n• Mensaje: ${note}`;

    openWhatsApp(msg);
  });

  // Selector de temporada (Temporada Baja vs Verano 2027)
  const seasonBtns = document.querySelectorAll(".season-btn");
  const priceBadges = document.querySelectorAll("[data-price-baja]");
  const priceNotes = document.querySelectorAll("[data-note-baja]");

  seasonBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      seasonBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const season = btn.dataset.season;

      priceBadges.forEach((el) => {
        el.textContent = season === "verano" ? el.dataset.priceVerano : el.dataset.priceBaja;
      });
      priceNotes.forEach((el) => {
        el.textContent = season === "verano" ? el.dataset.noteVerano : el.dataset.noteBaja;
      });
    });
  });

  // Pestañas de Recomendaciones del Valle del Elqui
  const recoTabs = document.querySelectorAll(".reco-tab");
  const recoPanels = document.querySelectorAll(".reco-panel");

  recoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      recoTabs.forEach((t) => t.classList.remove("active"));
      recoPanels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const target = document.getElementById(`reco-${tab.dataset.reco}`);
      target?.classList.add("active");
    });
  });

  // Filtros de galería
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      galleryItems.forEach((item) => {
        if (filter === "all" || item.dataset.category === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  // Lightbox para ver fotos en grande
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.querySelector("figcaption");
      if (!img || !lightbox || !lightboxImg || !lightboxCaption) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = caption ? caption.textContent : "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  const closeLightbox = () => {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
  };

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});
