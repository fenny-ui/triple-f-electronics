document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Hamburger Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. Inquiry Cart Counter (Persists across pages using localStorage)
    let cartCount = parseInt(localStorage.getItem('tripleFCart')) || 0;
    const cartDisplay = document.getElementById('cart-count');
    
    if (cartDisplay) {
        cartDisplay.textContent = cartCount;
    }

    const addButtons = document.querySelectorAll('.add-to-cart');
    addButtons.forEach(button => {
        button.addEventListener('click', () => {
            cartCount++;
            localStorage.setItem('tripleFCart', cartCount);
            if (cartDisplay) {
                cartDisplay.textContent = cartCount;
            }
            
            // Visual feedback on button
            const originalText = button.textContent;
            button.textContent = "✓ Added!";
            button.style.backgroundColor = "#16a34a";
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.backgroundColor = "";
            }, 1000);
        });
    });

    // 3. Contact / Repair Form Submission Handler
    const contactForm = document.getElementById('contact-form');
    const feedbackMsg = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevents page reload
            
            const name = document.getElementById('name').value.trim();
            const service = document.getElementById('service-type').value;

            feedbackMsg.style.color = "#16a34a";
            feedbackMsg.textContent = `Thank you, ${name}! Your ${service} request has been received by Triple F Electronics. We will call you shortly.`;
            
            contactForm.reset();
        });
    }
});
