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
});

/**
 * 1. Loading Screen Controller
 */
function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;

    window.addEventListener("load", () => {
        // Allow loading animation to complete smoothly
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 1200);
    });

    // Fallback if load event takes too long
    setTimeout(() => {
        if (loader.style.visibility !== "hidden") {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }
    }, 4000);
}

/**
 * 2. Mouse-following Radial Glow Effect
 */
function initMouseGlow() {
    const glow = document.getElementById("mouse-glow");
    if (!glow) return;

    // Throttle cursor positioning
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

    // Close menu when clicking a link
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
                // Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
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
    const particleCount = Math.min(40, Math.floor((width * height) / 40000)); // Adaptive count

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = Math.random() * 0.15 - 0.075;
            this.speedY = Math.random() * 0.15 - 0.075;
            this.opacity = Math.random() * 0.4 + 0.1;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > width) this.speedX *= -1;
            if (this.y < 0 || this.y > height) this.speedY *= -1;
        }

        draw() {
            ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Initialize particles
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

    // Handle Resize
    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}

/**
 * 6. Contact Form Success Validation Mockup
 */
function initContactForm() {
    const form = document.getElementById("contact-form");
    const successMsg = document.getElementById("form-success");

    if (!form || !successMsg) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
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
