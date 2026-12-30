// NIVARAO CAFE — Lightweight UI Interactions
(() => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];

  // Dynamic footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Header scroll state + active nav highlight
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
    const scrollPos = window.scrollY + 120;
    let currentId = "home";
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) currentId = sec.id;
    }
    links.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile navigation drawer
  if (menuToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    links.forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Menu category filtering
  const tabs = [...document.querySelectorAll(".menu-tab")];
  const menuCards = [...document.querySelectorAll(".menu-card")];
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const cat = tab.dataset.category;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      menuCards.forEach((card) => {
        const show = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Scroll reveal animations
  const reveals = [...document.querySelectorAll(".reveal")];
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Gallery lightbox
  const galleryItems = [...document.querySelectorAll(".gallery-item")];
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeIndex = 0;

  if (lightbox && lbImg && lbCaption && galleryItems.length) {
    const showSlide = (idx) => {
      activeIndex = (idx + galleryItems.length) % galleryItems.length;
      const item = galleryItems[activeIndex];
      const thumb = item.querySelector("img");
      lbImg.src = item.dataset.full || thumb.src;
      lbImg.alt = thumb.alt || "";
      lbCaption.textContent = item.dataset.caption || "";
    };

    const openLb = (idx) => {
      showSlide(idx);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    };

    const closeLb = () => {
      lightbox.hidden = true;
      document.body.style.overflow = "";
    };

    galleryItems.forEach((item, idx) => {
      item.addEventListener("click", () => openLb(idx));
    });

    lbClose?.addEventListener("click", closeLb);
    lbPrev?.addEventListener("click", () => showSlide(activeIndex - 1));
    lbNext?.addEventListener("click", () => showSlide(activeIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLb();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showSlide(activeIndex - 1);
      if (e.key === "ArrowRight") showSlide(activeIndex + 1);
    });
  }
})();
