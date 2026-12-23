
    // =========================
    // 1. THEME SWITCHER
    // =========================

    document.addEventListener("DOMContentLoaded", () => {

    const themeButtons = document.querySelectorAll(".theme-btn");
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

    htmlElement.setAttribute("data-theme", savedTheme);

    themeButtons.forEach(button => {

      button.classList.toggle(
        "active",
        button.dataset.themeChoice === savedTheme
      );

      button.addEventListener("click", () => {

        const selectedTheme = button.dataset.themeChoice;

        htmlElement.setAttribute("data-theme", selectedTheme);

        localStorage.setItem("portfolio-theme", selectedTheme);

        themeButtons.forEach(btn => {
          btn.classList.remove("active");
        });

        button.classList.add("active");

      });

    });


    // =========================
    // 2. MOBILE MENU
    // =========================

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    menuBtn.addEventListener("click", () => {

      navLinks.classList.toggle("open");

      const isOpen = navLinks.classList.contains("open");

      menuBtn.setAttribute("aria-expanded", isOpen);

      menuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    });


    // Close menu after clicking a link

    document.querySelectorAll(".nav-links a").forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

      });

    });


    // =========================
    // 3. REVEAL ANIMATION
    // =========================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

      const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            obs.unobserve(entry.target);

          }

        });

      }, {
        threshold: 0.12
      });

      revealElements.forEach(element => {
        observer.observe(element);
      });

    } else {

      revealElements.forEach(element => {
        element.classList.add("visible");
      });

    }


    // =========================
    // 4. BACK TO TOP
    // =========================

    const backTop = document.getElementById("backTop");

    window.addEventListener("scroll", () => {

      if (window.scrollY > 350) {
        backTop.classList.add("show");
      } else {
        backTop.classList.remove("show");
      }

    });

    backTop.addEventListener("click", () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });


    // =========================
    // 5. ACTIVE NAV LINK
    // =========================

    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

      let currentSection = "";

      sections.forEach(section => {

        const sectionTop = section.offsetTop - 130;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionBottom
        ) {
          currentSection = section.getAttribute("id");
        }

      });

      navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
          link.classList.add("active");
        }

      });

    });


    // =========================
    // 6. WHATSAPP CONTACT FORM
    // =========================

    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      // Your WhatsApp number
      const whatsappNumber = "923337988958";

      // Prepare WhatsApp message
      const messageText =
        "Assalam-o-Alaikum Fateh Muhammad!" + "\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Subject: " + subject + "\n\n" +
        "Message:\n" + message;

      // Encode message for URL
      const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(messageText);

      // Open WhatsApp
      const whatsappWindow = window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

      // Fallback if popup is blocked
      if (!whatsappWindow) {
        window.location.href = whatsappURL;
      }

    });


    // =========================
    // 7. COPYRIGHT YEAR
    // =========================

    document.getElementById("year").textContent =
      new Date().getFullYear();
})


 