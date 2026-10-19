/**
 * Muthyala Uma Maheshwari - Interactive Portfolio Script
 * Pure Vanilla ES6 JS
 */

document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initMouseGlow();
    initMobileNav();
    initScrollReveal();
    initParticles();
    initContactForm();
    initScrollProgress();
    initBackToTop();
    initStatsCounter();
});

/**
 * 1. Loading Screen Controller
 */
function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 1000);
    });

    // Fallback if load event takes too long
    setTimeout(() => {
        if (loader.style.visibility !== "hidden") {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }
    }, 3000);
}

/**
 * 2. Mouse-following Radial Glow Effect
 */
function initMouseGlow() {
    const glow = document.getElementById("mouse-glow");
    if (!glow) return;

    let ticking = false;

    window.addEventListener("mousemove", (e) => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                glow.style.left = `${e.clientX}px`;
                glow.style.top = `${e.clientY}px`;
                ticking = false;
            });
            ticking = true;
        }
    });
}

/**
 * 3. Mobile Responsive Navigation Toggle
 */
function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    
    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
        toggle.classList.toggle("active");
        links.classList.toggle("active");
    });

    links.querySelectorAll("a").forEach(item => {
        item.addEventListener("click", () => {
            toggle.classList.remove("active");
            links.classList.remove("active");
        });
    });
}

/**
 * 4. Intersection Observer for Scroll Reveals
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".scroll-reveal");
    
    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
}

/**
 * 5. Subtle Floating Background Particles
 */
function initParticles() {
    const container = document.getElementById("particles-container");
    if (!container) return;

    const canvas = document.createElement("canvas");
    container.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = Math.min(30, Math.floor((width * height) / 50000));

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = Math.random() * 0.1 - 0.05;
            this.speedY = Math.random() * 0.1 - 0.05;
            this.opacity = Math.random() * 0.3 + 0.08;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > width) this.speedX *= -1;
            if (this.y < 0 || this.y > height) this.speedY *= -1;
        }

        draw() {
            // Updated to cyan accent color rgba(6, 182, 212)
            ctx.fillStyle = `rgba(6, 182, 212, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}

/**
 * 6. Contact Form Web3Forms Integration
 */
function initContactForm() {
    const form = document.getElementById("contact-form");
    const successMsg = document.getElementById("form-success");

    if (!form || !successMsg) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const nameRegex = /^[A-Za-z\s]+$/;
        if (!nameRegex.test(name)) {
            alert("Name should only contain letters and spaces.");
            return;
        }
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name && email && subject && message) {
            const btn = form.querySelector(".btn-submit");
            btn.disabled = true;
            btn.innerHTML = '<span>Sending...</span>';

            const formData = new FormData(form);

            fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    form.style.display = "none";
                    successMsg.style.display = "block";
                    form.reset();
                } else {
                    console.log(response);
                    alert(json.message || "Something went wrong!");
                    btn.disabled = false;
                    btn.innerHTML = '<span>Send Message</span>';
                }
            })
            .catch(error => {
                console.log(error);
                alert("Form submission failed. Please try again.");
                btn.disabled = false;
                btn.innerHTML = '<span>Send Message</span>';
            });
        }
    });
}

/**
 * 7. Scroll Progress Bar
 */
function initScrollProgress() {
    const bar = document.getElementById("scroll-progress-bar");
    if (!bar) return;

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        bar.style.width = `${progress}%`;
    });
}

/**
 * 8. Back to Top Button
 */
function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            btn.classList.add("visible");
        } else {
            btn.classList.remove("visible");
        }
    });

    btn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/**
 * 9. Project Filtering Tab Logic
 */
function filterProjects(category) {
    const cards = document.querySelectorAll(".project-large-card");
    const buttons = document.querySelectorAll(".filter-btn");

    // Update active class on filter buttons
    buttons.forEach(btn => {
        if (btn.getAttribute("onclick").includes(`'${category}'`)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    cards.forEach(card => {
        const cardCat = card.getAttribute("data-category") || "";
        const matches = (category === "all") || cardCat.split(" ").includes(category);
        if (matches) {
            card.style.display = "grid";
            // Soft trigger opacity
            setTimeout(() => {
                card.style.opacity = "1";
                card.style.transform = "scale(1)";
            }, 50);
        } else {
            card.style.opacity = "0";
            card.style.transform = "scale(0.95)";
            setTimeout(() => {
                card.style.display = "none";
            }, 300);
        }
    });
}

// Make filterProjects function globally accessible
window.filterProjects = filterProjects;

/**
 * 10. LeetCode Animated Counter Logic
 */
function initStatsCounter() {
    const counterElement = document.getElementById("leetcode-counter");
    if (!counterElement) return;

    const target = parseInt(counterElement.getAttribute("data-count"));
    let counted = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                counted = true;
                let current = 0;
                const increment = Math.ceil(target / 80); // Rate of change
                const interval = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counterElement.textContent = target + "+";
                        clearInterval(interval);
                    } else {
                        counterElement.textContent = current;
                    }
                }, 20);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(counterElement);
}
