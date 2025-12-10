// --- MOBILE MENU TOGGLE ---
function toggleMenu() {
    const menu = document.getElementById("navMenu");
    const btn = document.getElementById("hamburgerBtn");
    
    // Toggle the 'active' class on the menu for CSS visibility
    menu.classList.toggle("active");
    
    // Change the hamburger icon (☰ to ✖)
    btn.textContent = menu.classList.contains("active") ? "✖" : "☰";
}

document.addEventListener("DOMContentLoaded", () => {
    
    // --- NAV LINK ACTIVE STATE & MENU CLOSE ON CLICK ---
    const navLinks = document.querySelectorAll("#navMenu a");
    const menu = document.getElementById("navMenu");
    const btn = document.getElementById("hamburgerBtn");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            // Remove active-link from all
            navLinks.forEach(item => item.classList.remove("active-link"));
            // Add active-link to clicked one
            link.classList.add("active-link");
            
            // Close the menu on mobile after clicking a link
            if (menu.classList.contains("active")) {
                menu.classList.remove("active");
                btn.textContent = "☰";
            }
        });
    });

    
    // --- STICKY HEADER SCROLL EFFECT ---
    const mainHeader = document.getElementById("mainHeader");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) { 
            mainHeader.classList.add("scrolled");
        } else {
            mainHeader.classList.remove("scrolled");
        }
    });

    
    // --- FADE-IN SCROLL ANIMATION ---
    const faders = document.querySelectorAll('.fade-in-section');
    // Options: trigger when 10% of the element is visible
    const options = {threshold: 0.1};

    const appearOnScroll = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            // Stop observing once it's visible
            obs.unobserve(entry.target);
        });
    }, options);

    faders.forEach(fader => appearOnScroll.observe(fader));
    
    
    // --- BACK TO TOP BUTTON ---
    const backToTop = document.getElementById("backToTop");
    
    // Show/Hide button based on scroll position
    window.addEventListener("scroll", () => {
        backToTop.style.display = window.scrollY > 400 ? "inline-block" : "none";
    });

    // Scroll to the top when clicked
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});