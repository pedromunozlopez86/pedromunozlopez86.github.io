(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.getElementById("current-year").textContent = new Date().getFullYear();

  /* ---------------- i18n ---------------- */
  var translations = {
    en: {
      "nav.impact": "Impact",
      "nav.cases": "Case Studies",
      "nav.exp": "Experience",
      "nav.stack": "Stack & AI",
      "nav.contact": "Contact",
      "hero.availability": "Open to Senior Tech Lead & Engineering Manager roles",
      "hero.location": "Santiago, Chile · Remote / Hybrid LATAM",
      "hero.role": "Senior Technical Lead & Engineering Manager · Cloud-Native, EDA & AI-Driven Architecture",
      "hero.desc":
        "I lead the modernization of mission-critical banking, insurance, and logistics platforms. Combining hands-on technical direction, vendor-agnostic governance, and agentic AI workflows to transform monolithic and native systems into resilient distributed architectures.",
      "hero.ctaPrimary": "Explore architecture case studies",
      "hero.ctaSecondary": "Schedule a conversation",
      "metrics.eyebrow": "Results",
      "metrics.heading": "Measurable Impact",
      "metrics.u2": "roles",
      "metrics.u3": "days",
      "metrics.u4": "years",
      "metrics.m1":
        "Response time reduction through polyglot persistence (PostgreSQL/MongoDB) and distributed Redis caching on GCP.",
      "metrics.m2":
        "Engineering roles internalized after building and defending a CAPEX/OPEX business case before executive leadership at CMPC.",
      "metrics.m3":
        "Executive roadmap designed to transition critical platforms toward Microfrontends (React/Vite) and Microservices (NestJS).",
      "metrics.m4":
        "Years leading mission-critical technical operations and enterprise software delivery with zero-regression standards.",
      "cases.eyebrow": "Architecture & Technical Leadership",
      "cases.title": "Mission-Critical Case Studies",
      "cases.subtitle": "Enterprise modernization, high-concurrency BFFs, and core system decoupling initiatives.",
      "cases.c1.title": "Mobile HOME Migration to Web Components & Go BFFs",
      "cases.c1.desc":
        "Technical direction of the Mobile HOME squad leading the transition from native iOS/Android screens to modular Angular Web Components embedded in hybrid channels, backed by high-concurrency Go BFFs orchestrated via Kong API Gateway with end-to-end payload encryption.",
      "cases.c2.title": "Event-Driven Maritime Ecosystem (Shippeo & Fiberplace)",
      "cases.c2.desc":
        "Event-driven architecture and integration on Google Cloud Platform connecting real-time global vessel tracking with the core logistics platform (Fiberplace). Port Laytime calculation automation, transactional isolation in PostgreSQL, and multi-business technical governance.",
      "cases.c3.title": "Legacy Transactional Core Modernization with Kafka & GCP",
      "cases.c3.desc":
        "Progressive decoupling of monolithic Java/SQL business logic into distributed NestJS microservices on GCP. Resilient asynchronous workflows with Apache Kafka and polyglot persistence (PostgreSQL + MongoDB + Redis) achieving a 35% latency reduction.",
      "cases.c4.title": "Full-Stack Platforms & Spec-Driven AI Agent Workflows",
      "cases.c4.desc":
        "Standardization of engineering workflows with GitHub Copilot Agent Mode, Claude Code, Gemini CLI, and MCP servers. End-to-end delivery of production apps using Vue 3 / Nuxt 3, TypeScript, Supabase, and Python/OpenCV processing pipelines.",
      "exp.eyebrow": "Experience & Leadership",
      "exp.title": "Professional Trajectory",
      "exp.e1":
        "Technical leadership of Mobile-to-Web hybrid architecture (Angular Web Components), high-concurrency Go BFF design over Kong API Gateway, security/observability governance, and adoption of AI agent workflows and MCP servers.",
      "exp.e2":
        "Event-Driven architecture design on GCP for maritime integration (Shippeo/Fiberplace), port Laytime automation, 90-day executive roadmap toward Microfrontends/NestJS, and business case defense to internalize 8 engineering roles.",
      "exp.e3":
        "Migration of Java/SQL transactional core to NestJS microservices on GCP, asynchronous messaging with Apache Kafka, and polyglot persistence optimization with Redis (-35% latency).",
      "exp.e4":
        "Technical leadership of high-traffic web platforms using Vue.js 3, React, and TypeScript, alongside secure NestJS APIs and continuous team mentorship.",
      "exp.e5":
        "E-learning web platform development in 2021 preceded by 10 years leading mission-critical field technical operations under zero-failure standards.",
      "stack.eyebrow": "Capabilities & Credentials",
      "stack.title": "Technical Matrix, Leadership & Education",
      "stack.s1": "Leadership & Strategy",
      "stack.s2": "Architecture & Backend",
      "stack.s3": "Cloud, Events & Data",
      "stack.s4": "Frontend & AI Engineering",
      "edu.title": "Higher Education",
      "cert.title": "Certifications & Languages",
      "cert.lang": "Languages:",
      "cert.langs": "Spanish (Native) · Professional English (B2 Technical)",
      "contact.eyebrow": "Let's Connect",
      "contact.title": "Looking for technical leadership to scale your platform?",
      "contact.desc":
        "Open to discussing Senior Technical Lead, Engineering Manager, or Solutions Architecture roles across banking, fintech, logistics, and AI-first platforms in Chile or remote LATAM.",
      "contact.copy": "Copy email",
      "contact.copied": "Copied!",
      "footer.note": "Clean architecture, continuous delivery, and pragmatic leadership."
    },
    es: {
      "contact.copied": "¡Copiado!"
    }
  };

  var defaultTexts = {};
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    defaultTexts[el.dataset.i18n] = el.textContent.trim().replace(/\s+/g, " ");
  });

  var currentLang = "es";

  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || defaultTexts[key] || translations.es[key] || "";
  }

  function setLang(lang) {
    currentLang = lang === "en" ? "en" : "es";
    root.lang = currentLang;
    document.querySelectorAll(".seg__btn").forEach(function (b) {
      var active = b.dataset.lang === currentLang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    localStorage.setItem("lang", currentLang);
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  document.querySelectorAll(".seg__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.dataset.lang);
    });
  });

  if (localStorage.getItem("lang") === "en") setLang("en");

  /* ---------------- Tema ---------------- */
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  function syncThemeColor() {
    metaTheme.setAttribute("content", root.classList.contains("dark") ? "#08080a" : "#f6f6f3");
  }
  syncThemeColor();

  document.getElementById("theme-toggle").addEventListener("click", function () {
    var dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
    syncThemeColor();
  });

  /* ---------------- Menú móvil ---------------- */
  var menuBtn = document.getElementById("menu-toggle");
  var menu = document.getElementById("mobile-menu");

  function closeMenu() {
    menu.classList.add("hidden");
    menu.classList.remove("flex");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", function () {
    var open = menu.classList.contains("hidden");
    menu.classList.toggle("hidden", !open);
    menu.classList.toggle("flex", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------------- Copiar email ---------------- */
  var copyBtn = document.getElementById("copy-email");
  var copyLabel = document.getElementById("copy-email-label");
  copyBtn.addEventListener("click", function () {
    var email = copyBtn.dataset.email;
    var done = function () {
      copyLabel.textContent = t("contact.copied");
      setTimeout(function () {
        copyLabel.textContent = t("contact.copy");
      }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(done, function () {
        window.location.href = "mailto:" + email;
      });
    } else {
      window.location.href = "mailto:" + email;
    }
  });

  /* ---------------- Spotlight + glow de cursor ---------------- */
  if (window.matchMedia("(hover: hover)").matches) {
    var glow = document.querySelector(".bg-fx__glow");
    window.addEventListener(
      "pointermove",
      function (e) {
        glow.style.setProperty("--mx", e.clientX + "px");
        glow.style.setProperty("--my", e.clientY + "px");
      },
      { passive: true }
    );

    document.querySelectorAll(".spot").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--x", e.clientX - r.left + "px");
        card.style.setProperty("--y", e.clientY - r.top + "px");
      });
    });
  }

  /* ---------------- Sección activa en el nav ---------------- */
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = ["impacto", "arquitectura", "trayectoria", "stack", "contacto"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          navLinks.forEach(function (link) {
            if (link.getAttribute("href") === id) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------------- Marquee (bucle infinito) ---------------- */
  var track = document.querySelector(".marquee__track");
  if (track && !reduceMotion) {
    Array.prototype.forEach.call(track.children, function (li) {
      var clone = li.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  }

  /* ---------------- Mostrar página ---------------- */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      root.classList.remove("is-loading");
      if (!reduceMotion) startMotion();
    });
  });

  /* ---------------- Animaciones (GSAP + Lenis + SplitType) ---------------- */
  function startMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    if (window.Lenis) {
      var lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);

      document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          var id = a.getAttribute("href");
          var target = id.length > 1 && document.querySelector(id);
          if (!target) return;
          e.preventDefault();
          lenis.scrollTo(target, { offset: -90 });
          history.replaceState(null, "", id);
        });
      });
    }

    // Intro del hero
    var intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro.from(".topbar", { y: -40, opacity: 0, duration: 1 }, 0);

    var line = document.querySelector(".hero-line");
    if (line && window.SplitType) {
      var split = new window.SplitType(line, { types: "chars" });
      intro.from(split.chars, { yPercent: 110, opacity: 0, rotate: 6, duration: 1.1, stagger: 0.035 }, 0.1);
    }
    intro
      .from(".hero-last", { yPercent: 40, opacity: 0, filter: "blur(12px)", duration: 1.3 }, 0.45)
      .from(".hero-intro", { y: 24, opacity: 0, duration: 1, stagger: 0.12 }, 0.55);

    gsap.to(".hero-title", {
      yPercent: -18,
      opacity: 0.35,
      ease: "none",
      scrollTrigger: { trigger: "#inicio", start: "top top", end: "bottom top", scrub: true }
    });

    // Reveal en scroll
    gsap.set("[data-reveal]", { opacity: 0, y: 40 });
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 88%",
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true });
      }
    });

    // Contadores
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var end = parseFloat(el.dataset.count);
      var prefix = el.dataset.prefix || "";
      var suffix = el.dataset.suffix || "";
      var state = { v: 0 };
      el.textContent = prefix + "0" + suffix;
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: function () {
          gsap.to(state, {
            v: end,
            duration: 1.8,
            ease: "power3.out",
            onUpdate: function () { el.textContent = prefix + Math.round(state.v) + suffix; }
          });
        }
      });
    });

    // Línea de la trayectoria
    gsap.fromTo(
      ".timeline__progress",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 65%", scrub: 0.6 }
      }
    );
    document.querySelectorAll(".timeline__item").forEach(function (item) {
      ScrollTrigger.create({ trigger: item, start: "top 68%", toggleClass: "is-reached" });
    });

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }
})();
