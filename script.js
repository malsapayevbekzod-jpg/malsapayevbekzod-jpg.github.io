/* ==========================================================================
   Matsapayev Bekzod — Portfolio Script
   ========================================================================== */
const ROLES = [
  "Axborot tizimlari va texnologiyalari",
  "Matematika va Fizika ishqibozi",
  "TDIU To'rtko'l fakulteti • 3-kurs"
];

const SECTION_TITLES = {
  home: "Bosh sahifa",
  about: "Men haqimda",
  interests: "Qiziqishlarim",
  motto: "Hayotiy shior",
  contact: "Aloqa"
};

document.addEventListener("DOMContentLoaded", () => {
  initYears();
  initTheme();
  initSidebar();
  initTypingEffect();
  initScrollReveal();
  initCornerQuote();
  initCopyButtons();
  initProfileModal();
  initContactForm();
});

function initYears() {
  const year = new Date().getFullYear();
  const y1 = document.getElementById("currentYear");
  const y2 = document.getElementById("sidebarYear");
  if (y1) y1.textContent = year;
  if (y2) y2.textContent = year;
}

/* ==========================================================================
   Theme Toggle (Dark / Light)
   ========================================================================== */
function initTheme() {
  const toggleBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  toggleBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

/* ==========================================================================
   Collapsible Left Sidebar & Active Section Tracking
   ========================================================================== */
function initSidebar() {
  const toggleBtn = document.getElementById("sidebarToggleBtn");
  const closeBtn = document.getElementById("sidebarCloseBtn");
  const backdrop = document.getElementById("sidebarBackdrop");
  const links = document.querySelectorAll(".sidebar-link");
  const sections = document.querySelectorAll("main section[id]");
  const topbarTitle = document.getElementById("topbarTitle");

  const isMobile = () => window.innerWidth <= 1024;

  if (isMobile()) {
    document.body.classList.remove("sidebar-open");
    toggleBtn?.setAttribute("aria-expanded", "false");
  }

  const setSidebar = (open) => {
    document.body.classList.toggle("sidebar-open", open);
    toggleBtn?.setAttribute("aria-expanded", String(open));
  };

  toggleBtn?.addEventListener("click", () => {
    setSidebar(!document.body.classList.contains("sidebar-open"));
  });

  closeBtn?.addEventListener("click", () => setSidebar(false));
  backdrop?.addEventListener("click", () => setSidebar(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMobile() && document.body.classList.contains("sidebar-open")) {
      setSidebar(false);
    }
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      if (isMobile()) setSidebar(false);
    });
  });

  const updateActiveSection = () => {
    let currentId = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 170;
      if (window.scrollY >= top) {
        currentId = sec.id;
      }
    });

    links.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === currentId);
    });

    if (topbarTitle && SECTION_TITLES[currentId]) {
      topbarTitle.textContent = SECTION_TITLES[currentId];
    }
  };

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  updateActiveSection();
}

/* ==========================================================================
   Corner Quote Widget (minimize / reopen)
   ========================================================================== */
function initCornerQuote() {
  const quoteBox = document.getElementById("cornerQuote");
  const closeBtn = document.getElementById("cornerQuoteClose");
  const reopenBtn = document.getElementById("quoteReopenBtn");

  closeBtn?.addEventListener("click", () => {
    quoteBox?.classList.add("hidden");
    reopenBtn?.classList.add("visible");
  });

  reopenBtn?.addEventListener("click", () => {
    quoteBox?.classList.remove("hidden");
    reopenBtn?.classList.remove("visible");
  });
}

/* ==========================================================================
   Hero Typing Effect
   ========================================================================== */
function initTypingEffect() {
  const el = document.getElementById("typedRole");
  if (!el) return;

  let roleIndex = 0;
  let charIndex = ROLES[0].length;
  let isDeleting = false;

  const tick = () => {
    const current = ROLES[roleIndex];

    if (!isDeleting) {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 60);
    } else {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 35);
    }
  };

  setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2200);
}

/* ==========================================================================
   Scroll Reveal
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Copy to Clipboard Buttons
   ========================================================================== */
function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Nusxalandi: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });
}

/* ==========================================================================
   Corner Profile Modal
   ========================================================================== */
function initProfileModal() {
  const openBtn = document.getElementById("profileCornerBtn");
  const modal = document.getElementById("profileModal");
  const closeBtn = document.getElementById("profileModalClose");

  const open = () => {
    modal?.classList.add("open");
    modal?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openBtn?.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) close();
  });
}

/* ==========================================================================
   Contact Form Validation & Feedback
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    let isValid = true;
    const setError = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setError("nameError", "");
    setError("emailError", "");
    setError("subjectError", "");
    setError("messageError", "");

    if (name.length < 2) {
      setError("nameError", "Iltimos, ismingizni kiriting.");
      isValid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("emailError", "To'g'ri email manzilini kiriting.");
      isValid = false;
    }

    if (subject.length < 3) {
      setError("subjectError", "Mavzu kamida 3 ta belgidan iborat bo'lsin.");
      isValid = false;
    }

    if (message.length < 10) {
      setError("messageError", "Xabar kamida 10 ta belgidan iborat bo'lsin.");
      isValid = false;
    }

    if (!isValid) return;

    form.reset();
    showToast("Rahmat! Xabaringiz qabul qilindi.");
  });
}

/* ==========================================================================
   Toast Helper
   ========================================================================== */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}
