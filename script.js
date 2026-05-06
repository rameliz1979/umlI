/* ========================================================
   UML I – Guía Paso a Paso  |  script.js
   ======================================================== */

(function () {
  "use strict";

  /* ── State ── */
  const TOTAL = 7;
  let current = 1;

  /* ── DOM References ── */
  const navSteps = document.querySelectorAll(".nav-step");
  const modules = document.querySelectorAll(".module");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const indicator = document.getElementById("navIndicator");
  const progressBar = document.getElementById("progressBar");
  const backTop = document.getElementById("backTop");
  const tabBtns = document.querySelectorAll(".tab-btn");
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ── Navigate to a module ── */
  function goTo(n) {
    if (n < 1 || n > TOTAL) return;

    // hide current, show next
    modules[current - 1].classList.remove("active");
    navSteps[current - 1].classList.remove("active");
    if (current < n) navSteps[current - 1].classList.add("done");

    current = n;

    modules[current - 1].classList.add("active");
    navSteps.forEach((s, i) => {
      s.classList.remove("active");
      if (i < current - 1) s.classList.add("done");
      else if (i > current - 1) s.classList.remove("done");
    });
    navSteps[current - 1].classList.add("active");

    // update progress bar
    const pct = ((current - 1) / (TOTAL - 1)) * 100;
    progressBar.style.width = pct + "%";

    // update indicator & buttons
    indicator.textContent = current + " / " + TOTAL;
    btnPrev.disabled = current === 1;
    btnNext.disabled = current === TOTAL;
    if (current === TOTAL) {
      btnNext.textContent = "¡Completado! 🎉";
    } else {
      btnNext.textContent = "Siguiente →";
    }

    // scroll to modules section smoothly
    document
      .getElementById("modulos")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ── Nav step clicks ── */
  navSteps.forEach((btn, i) => {
    btn.addEventListener("click", () => goTo(i + 1));
  });

  /* ── Prev / Next buttons ── */
  btnPrev.addEventListener("click", () => goTo(current - 1));
  btnNext.addEventListener("click", () => {
    if (current < TOTAL) goTo(current + 1);
  });

  /* ── Template Tabs ── */
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      const container = btn.closest(".template-container");

      // deactivate all in this container
      container
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      container
        .querySelectorAll(".tab-content")
        .forEach((c) => c.classList.remove("active"));

      // activate chosen
      btn.classList.add("active");
      container.querySelector("#" + target).classList.add("active");
    });
  });

  /* ── Back to Top button ── */
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 400) {
        backTop.classList.add("visible");
      } else {
        backTop.classList.remove("visible");
      }
    },
    { passive: true },
  );

  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ── Keyboard navigation ── */
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" && !btnNext.disabled) goTo(current + 1);
    if (e.key === "ArrowLeft" && !btnPrev.disabled) goTo(current - 1);
  });

  /* ── Intersection Observer: animate cards on scroll ── */
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    const observeCards = () => {
      document
        .querySelectorAll(
          ".card, .tool-card, .technique-card, .key-card, .norm-card, .doc-section, .card-card",
        )
        .forEach((el) => {
          el.style.opacity = "0";
          el.style.transform = "translateY(24px)";
          el.style.transition = "opacity .45s ease, transform .45s ease";
          observer.observe(el);
        });
    };

    // Re-run observers when moving between modules because new cards appear
    document
      .querySelectorAll(".nav-step, #btnPrev, #btnNext")
      .forEach((btn) => {
        btn.addEventListener("click", () => setTimeout(observeCards, 50));
      });

    // Initial run
    observeCards();
  }

  /* ── Hero "Comenzar ahora" smooth scroll ── */
  document.querySelector(".btn-hero")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("modulos").scrollIntoView({ behavior: "smooth" });
  });

  /* ── Mini progress tooltip on nav steps ── */
  navSteps.forEach((step, i) => {
    step.setAttribute("title", "Ir al Módulo " + (i + 1));
  });

  /* ── Initial state ── */
  goTo(1);
})();
