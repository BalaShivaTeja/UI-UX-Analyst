const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.querySelectorAll(".desktop-nav a, .mobile-menu a");
const revealEls = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const caseButtons = document.querySelectorAll(".case-button");
const modal = document.getElementById("caseModal");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const modalKicker = document.getElementById("modalKicker");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalFocus = document.getElementById("modalFocus");
const modalOutcome = document.getElementById("modalOutcome");
const yearEl = document.getElementById("year");

const caseStudies = {
  schwab: {
    kicker: "Enterprise finance UI",
    title: "Charles Schwab Design Execution",
    summary:
      "Use this case study to show Bala as a frontend lead who can turn complex business requirements into polished, reusable, user-friendly enterprise screens. Focus less on backend breadth and more on consistency, usability, information hierarchy, and component-driven design delivery.",
    focus: [
      "React 18, Next.js, TypeScript, reusable component architecture",
      "Figma-driven implementation with pixel-accurate UI refinement",
      "Dashboard-style screen design for data-heavy workflows",
      "Cross-functional collaboration with engineering and architecture teams"
    ],
    outcome: [
      "Demonstrates ability to establish consistent look and feel",
      "Shows scalable screen system thinking, not isolated page building",
      "Supports the JD's usability, design pattern, and interface execution themes",
      "Good flagship case study for the top of the portfolio"
    ]
  },
  centene: {
    kicker: "Healthcare UX delivery",
    title: "Accessible Member-Facing Interfaces",
    summary:
      "Frame this project around accessibility, responsive design, and usability in a compliance-sensitive environment. This gives the portfolio strong alignment with ADA, usability testing, and standards-oriented delivery.",
    focus: [
      "Responsive healthcare screens using React.js, Next.js, HTML5, CSS3",
      "Material-UI, Bootstrap, and Figma-based UI consistency",
      "Accessible interface patterns and readable workflows",
      "Stakeholder collaboration across business, QA, and engineering"
    ],
    outcome: [
      "Supports ADA and WCAG-oriented positioning",
      "Shows design discipline in a highly regulated enterprise setting",
      "Connects well to user-centered thinking and quality assurance",
      "Excellent proof point for UI/UX Analyst role fit"
    ]
  },
  autodesk: {
    kicker: "UX collaboration proof",
    title: "User Research and Usability Support",
    summary:
      "Use this as a supporting case study that strengthens the pure UX side of the portfolio. It helps answer any concern that the profile is too engineering-heavy by showing direct collaboration with UI/UX teams and iterative improvement practices.",
    focus: [
      "Collaboration with UI/UX teams",
      "User research, usability testing, and iterative design improvements",
      "Reusable UI modules and interface optimization",
      "Validation through testing and quality assurance"
    ],
    outcome: [
      "Directly supports the JD's research and usability expectations",
      "Shows end-user advocacy and iterative product thinking",
      "Balances the portfolio narrative between engineering and UX",
      "Best supporting proof for interviews and recruiter discussion"
    ]
  }
};

function setTheme(theme) {
  if (theme === "light") {
    body.classList.add("light-theme");
  } else {
    body.classList.remove("light-theme");
  }
}

function initTheme() {
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  setTheme(prefersLight ? "light" : "dark");
}

function animateCounter(el) {
  const target = Number(el.dataset.target);
  let current = 0;
  const increment = Math.max(1, Math.ceil(target / 40));

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = `${current}+`;
  }, 35);
}

function populateModal(data) {
  modalKicker.textContent = data.kicker;
  modalTitle.textContent = data.title;
  modalSummary.textContent = data.summary;

  modalFocus.innerHTML = "";
  modalOutcome.innerHTML = "";

  data.focus.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    modalFocus.appendChild(li);
  });

  data.outcome.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    modalOutcome.appendChild(li);
  });
}

themeToggle.addEventListener("click", () => {
  const isLight = body.classList.contains("light-theme");
  setTheme(isLight ? "dark" : "light");
});

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  mobileMenu.classList.toggle("open");
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        if (entry.target.classList.contains("counter")) {
          animateCounter(entry.target);
          revealObserver.unobserve(entry.target);
        }
      }
    });
  },
  { threshold: 0.18 }
);

revealEls.forEach(el => revealObserver.observe(el));
counters.forEach(counter => revealObserver.observe(counter));

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { threshold: 0.35 }
);

document.querySelectorAll("main section[id]").forEach(section => {
  sectionObserver.observe(section);
});

caseButtons.forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.case;
    const data = caseStudies[key];
    if (!data) return;

    populateModal(data);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

closeModalButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  });
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
});

yearEl.textContent = new Date().getFullYear();
initTheme();
