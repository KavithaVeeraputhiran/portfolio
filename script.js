// =============================
// Utility: update footer year
// =============================
document.addEventListener("DOMContentLoaded", () => {
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// ===================================
// Smooth scroll & active nav on scroll
// ===================================
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

// Optional: custom smooth scroll (CSS also handles this)
navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href");
        if (!targetId || !targetId.startsWith("#")) return;

        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});

// Highlight active section in side nav
// Highlight active section in side nav
const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                const activeLink = document.querySelector(
                    `.nav-link[href="#${id}"]`
                );

                // If there is no nav link for this section, do nothing
                if (!activeLink) return;

                navLinks.forEach((link) => {
                    const isActive = link === activeLink;
                    link.classList.toggle("active", isActive);
                    link.setAttribute("aria-current", isActive ? "page" : "false");
                });
            }
        });
    },
    {
        threshold: 0.5,
    }
);

sections.forEach((section) => sectionObserver.observe(section));

// =======================
// Skills bar animation
// =======================
const skillsSection = document.getElementById("skills");
const skillBars = document.querySelectorAll(".skill-bar-fill");

if (skillsSection && skillBars.length) {
    const skillsObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Animate each bar to its percentage
                    skillBars.forEach((bar) => {
                        const target = bar.dataset.percentage;
                        if (!bar.dataset.animated) {
                            bar.style.width = `${target}%`;
                            bar.dataset.animated = "true"; // animate only once
                        }
                    });
                    observer.disconnect();
                }
            });
        },
        {
            threshold: 0.4,
        }
    );

    skillsObserver.observe(skillsSection);
}

// =======================
// Certificate modal popup
// =======================

// Map certificate IDs to images & titles
const certData = {
    aws: {
        title: "AWS Cloud Practitioner",
        image: "assets/cert_aws_full.jpg", // replace with your full-size image
    },
    leetcode: {
        title: "LeetCode Badge",
        image: "assets/cert_leetcode_full.jpg",
    },
    nptel: {
        title: "NPTEL Data Mining",
        image: "assets/cert_nptel_datamining_full.jpg",
    },
};

const modal = document.getElementById("cert-modal");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalClose = document.querySelector(".modal-close");
const modalOverlay = document.querySelector(".modal-overlay");

// Open modal when clicking "View Certificate"
document.querySelectorAll(".view-cert-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const id = button.dataset.cert;
        const data = certData[id];

        if (!data) return;

        modalImage.src = data.image;
        modalImage.alt = `${data.title} certificate preview`;
        modalTitle.textContent = data.title;

        modal.classList.add("active");
        document.body.style.overflow = "hidden";
        modal.setAttribute("aria-hidden", "false");
    });
});

// Close helpers
const closeModal = () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
    modal.setAttribute("aria-hidden", "true");
};

if (modalClose) {
    modalClose.addEventListener("click", closeModal);
}
if (modalOverlay) {
    modalOverlay.addEventListener("click", closeModal);
}

// Close on Esc
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
        closeModal();
    }
});

// =======================
// Contact form handler
// =======================
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = contactForm.name.value.trim();
        const email = contactForm.email.value.trim();

        // Simple feedback – you can replace with real backend logic later
        alert(
            `Thank you, ${name || "there"}! I have received your message and will get back to you at ${email}.`
        );

        contactForm.reset();
    });
}