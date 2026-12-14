(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.getElementById("current-year").textContent = new Date().getFullYear();

  /* ---------------- i18n ---------------- */
  var metaDesc = document.querySelector('meta[name="description"]');
  var defaultTitle = document.title;
  var defaultDesc = metaDesc ? metaDesc.getAttribute("content") : "";

  var translations = {
    en: {
      "meta.title": "Pedro Muñoz López | Senior Technical Lead & Engineering Manager",
      "meta.desc":
        "Executive and technical portfolio of Pedro Muñoz López — Senior Technical Lead & Engineering Manager specializing in engineering leadership, Cloud-Native architectures, EDA, Go, NestJS, and AI-Driven Engineering.",
      "nav.skip": "Skip to content",
      "nav.impact": "Impact",
      "nav.cases": "Case Studies",
      "nav.exp": "Experience",
      "nav.stack": "Stack & AI",
      "nav.contact": "Contact",
      "hero.availability": "Open to select Engineering Leadership roles · Tech Lead & EM",
      "hero.location": "Santiago, Chile · Remote / Hybrid LATAM",
      "hero.role": "Senior Technical Lead & Engineering Manager · Cloud-Native, EDA & AI-Driven Architecture",
      "hero.desc":
        "I lead engineering teams and the modernization of mission-critical banking, insurance, and logistics platforms. Combining hands-on technical direction, vendor-agnostic governance, and agentic AI workflows to transform monolithic and native systems into resilient distributed architectures.",
      "hero.ctaPrimary": "Explore architecture case studies",
      "hero.ctaSecondary": "Let's talk",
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
      "cases.c1.meta": "Digital Banking · Banco Falabella",
      "cases.c1.title": "Mobile HOME Migration to Web Components & Go BFFs",
      "cases.c1.desc":
        "Technical direction of the Mobile HOME squad leading the transition from native iOS/Android screens to modular Angular Web Components embedded in hybrid channels, backed by high-concurrency Go BFFs orchestrated via Kong API Gateway with end-to-end payload encryption.",
      "cases.c2.meta": "Global Logistics · CMPC",
      "cases.c2.title": "Event-Driven Maritime Ecosystem (Shippeo & Fiberplace)",
      "cases.c2.desc":
        "Event-driven architecture and integration on Google Cloud Platform connecting real-time global vessel tracking with the core logistics platform (Fiberplace). Port Laytime calculation automation, transactional isolation in PostgreSQL, and multi-business technical governance.",
      "cases.c3.meta": "Insurance · Vida Cámara",
      "cases.c3.title": "Legacy Transactional Core Modernization with Kafka & GCP",
      "cases.c3.desc":
        "Progressive decoupling of monolithic Java/SQL business logic into distributed NestJS microservices on GCP. Resilient asynchronous workflows with Apache Kafka and polyglot persistence (PostgreSQL + MongoDB + Redis) achieving a 35% latency reduction.",
      "cases.c4.title": "Full-Stack Platforms & Spec-Driven AI Agent Workflows",
      "cases.c4.desc":
        "Standardization of engineering workflows with GitHub Copilot Agent Mode, Claude Code, Gemini CLI, and MCP servers. End-to-end delivery of production apps using Vue 3 / Nuxt 3, TypeScript, Supabase, and Python/OpenCV processing pipelines.",
      "exp.eyebrow": "Experience & Leadership",
      "exp.title": "Professional Trajectory",
      "exp.e1.date": "Sep 2026 – Present",
      "exp.e1.via": "(via CodersLab)",
      "exp.e1.role": "Senior Technical Lead — Mobile HOME Squad",
      "exp.e1":
        "Technical leadership of Mobile-to-Web hybrid architecture (Angular Web Components), high-concurrency Go BFF design over Kong API Gateway, security/observability governance, and adoption of AI agent workflows and MCP servers.",
      "exp.e2.via": "(via Zenta Group)",
      "exp.e2.role": "Senior Technical Lead — Logistics Operations (Wood & Pulp)",
      "exp.e2":
        "Event-Driven architecture design on GCP for maritime integration (Shippeo/Fiberplace), port Laytime automation, 90-day executive roadmap toward Microfrontends/NestJS, and business case defense to internalize 8 engineering roles.",
      "exp.e3.via": "(via Muruna)",
      "exp.e3.role": "Senior Software Engineer / Technical Lead — Core Modernization",
      "exp.e3":
        "Migration of Java/SQL transactional core to NestJS microservices on GCP, asynchronous messaging with Apache Kafka, and polyglot persistence optimization with Redis (-35% latency).",
      "exp.e4.role": "Frontend Tech Lead & Full-Stack Developer",
      "exp.e4":
        "Technical leadership of high-traffic web platforms using Vue.js 3, React, and TypeScript, alongside secure NestJS APIs and continuous team mentorship.",
      "exp.e5.role": "Frontend Developer & Technical Operations Coordinator",
      "exp.e5":
        "E-learning web platform development in 2021 preceded by 10 years leading mission-critical field technical operations under zero-failure standards.",
      "stack.eyebrow": "Capabilities & Credentials",
      "stack.title": "Technical Matrix, Leadership & Education",
      "stack.s1": "Leadership & Strategy",
      "stack.s1.1": "Engineering Management & Hands-On Tech Lead",
      "stack.s1.2": "Cross-Cell Orchestration & Vendor-Agnostic Governance",
      "stack.s1.3": "Business Cases (CAPEX/OPEX) & Team Internalization",
      "stack.s1.4": "Tech Debt Management, SLOs & Agile Delivery",
      "stack.s2": "Architecture & Backend",
      "stack.s2.1": "EDA, Domain-Driven Design (DDD) & MACH",
      "stack.s2.2": "Go (Golang), NestJS, Node.js & TypeScript",
      "stack.s2.3": "Kong API Gateway & End-to-End Payload Encryption",
      "stack.s2.4": "RESTful APIs, GraphQL & Microservices",
      "stack.s3": "Cloud, Events & Data",
      "stack.s3.1": "Google Cloud Platform (GKE, Cloud Run, Pub/Sub)",
      "stack.s3.2": "Apache Kafka, Docker & Observability (Datadog)",
      "stack.s3.3": "PostgreSQL, MongoDB & Redis (Distributed Caching)",
      "stack.s3.4": "Transactional Isolation & High Availability",
      "stack.s4": "Frontend & AI Engineering",
      "stack.s4.1": "Microfrontends & Web Components (Angular, React, Vue 3)",
      "stack.s4.2": "GitHub Copilot Agent Mode, Claude Code & Gemini CLI",
      "stack.s4.3": "MCP Servers & Multi-Agent Orchestration",
      "stack.s4.4": "Spec-Driven & Eval-Driven Development",
      "edu.title": "Higher Education",
      "edu.d1": "B.S. in Computer Science & Informatics",
      "edu.d1.sub": "Universidad Gabriela Mistral · Graduated",
      "edu.d2": "Sound & Production Engineering",
      "edu.d2.sub": "Universidad de Las Américas · Completed Coursework",
      "cert.title": "Certifications & Languages",
      "cert.nestjs": "Scalable NestJS",
      "cert.lang": "Languages:",
      "cert.langs": "Spanish (Native) · Professional English (B2 Technical)",
      "contact.eyebrow": "Let's Connect",
      "contact.title": "Looking for technical leadership to scale your platform?",
      "contact.desc":
        "Open to discussing Engineering Manager, Tech Manager, Tech Team Lead, or Senior Technical Lead roles across banking, fintech, logistics, and AI-first platforms in Chile or remote LATAM.",
      "contact.copy": "Copy email",
      "contact.copied": "Copied!",
      "footer.note": "Clean architecture, continuous delivery, and pragmatic leadership."
    },
    es: {
      "meta.title": defaultTitle,
      "meta.desc": defaultDesc,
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
    document.title = t("meta.title") || defaultTitle;
    if (metaDesc) metaDesc.setAttribute("content", t("meta.desc") || defaultDesc);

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

  var urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang === "en" || urlLang === "es") {
    setLang(urlLang);
  } else if (localStorage.getItem("lang") === "en") {
    setLang("en");
  }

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