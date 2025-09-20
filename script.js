document.addEventListener("DOMContentLoaded", () => {
    // Modal Elements
    const modal = document.getElementById("ctaModal");
    const ctaBtn = document.getElementById("cta-btn");
    const closeBtn = document.querySelector(".close");
    const form = modal.querySelector("form");

    // Scroll-to-Top Button
    const scrollBtn = document.getElementById("scrollTopBtn");

    // Feature Cards for Animation
    const cards = document.querySelectorAll(".feature div");

    // Create notification element dynamically
    const notification = document.createElement("div");
    notification.className = "notification";
    document.body.appendChild(notification);

    // -----------------------------
    // Modal Functionality
    // -----------------------------
    ctaBtn.addEventListener("click", () => {
        modal.style.display = "flex";
        setTimeout(() => {
            form.querySelector("input").focus(); // Auto-focus first input
        }, 100);
    });

    closeBtn.addEventListener("click", () => closeModal());

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    function closeModal() {
        modal.style.display = "none";
    }

    // -----------------------------
    // Handle Form Submission
    // -----------------------------
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Stop page reload

        // Close modal & clear form
        form.reset();
        closeModal();

        // Show success notification
        showNotification("Your order has been successfully received!");
    });

    // -----------------------------
    // Scroll-to-Top Button
    // -----------------------------
    window.addEventListener("scroll", () => {
        scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
    });

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // -----------------------------
    // Card Fade-In on Scroll
    // -----------------------------
    cards.forEach((card) => {
        card.style.opacity = 0;
        card.style.transform = "translateY(50px)";
        card.style.transition = "all 0.6s ease-out";
    });

    window.addEventListener("scroll", () => {
        cards.forEach((card) => {
            const pos = card.getBoundingClientRect().top;
            if (pos < window.innerHeight - 50) {
                card.style.opacity = 1;
                card.style.transform = "translateY(0)";
            }
        });
    });

    // -----------------------------
    // Notification Function
    // -----------------------------
    function showNotification(message) {
        notification.innerText = message;
        notification.style.display = "block";
        notification.classList.add("show");

        // Hide after 3 seconds
        setTimeout(() => {
            notification.classList.remove("show");
            setTimeout(() => notification.style.display = "none", 300);
        }, 3000);
    }
});

const colors = ["#F44336","#E91E63","#9C27B0","#3F51B5","#03A9F4","#009688","#FF9800","#795548"];

document.querySelectorAll(".profile-pic").forEach(function(pic) {
    const name = pic.getAttribute("data-name");
    const img = pic.getAttribute("data-img");

    if(img) {
        // Use image if provided
        pic.style.backgroundImage = `url('${img}')`;
        pic.textContent = ''; // remove initial
    } else if(name) {
        // Use first initial if no image
        pic.textContent = name.trim().charAt(0);
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        pic.style.backgroundColor = randomColor;
    }
});
document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll(".card");

    function animateCards() {
        const triggerBottom = window.innerHeight * 0.9;

        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();

            if(rect.top < triggerBottom && !card.classList.contains("visible")) {
                setTimeout(() => {
                    card.classList.add("visible");
                }, index * 200); // stagger: 200ms per card
            }
        });
    }

    // Run on scroll and on load
    window.addEventListener("scroll", animateCards);
    animateCards(); // Also trigger on page load
});

