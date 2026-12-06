document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Hamburger Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. Load Cart Array from localStorage
    let cart = JSON.parse(localStorage.getItem('tripleFCartItems')) || [];
    const cartDisplay = document.getElementById('cart-count');
    const cartModal = document.getElementById('cart-modal');
    const openCartBtn = document.getElementById('open-cart');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartTotalPrice = document.getElementById('cart-total-price');

    function updateCartUI() {
        if (cartDisplay) {
            cartDisplay.textContent = cart.length;
        }
        if (cartItemsList && cartTotalPrice) {
            cartItemsList.innerHTML = '';
            let total = 0;

            if (cart.length === 0) {
                cartItemsList.innerHTML = '<li>Your cart is currently empty.</li>';
            } else {
                cart.forEach((item) => {
                    total += item.price;
                    const li = document.createElement('li');
                    li.innerHTML = `<span>${item.name}</span> <strong>KES ${item.price.toLocaleString()}</strong>`;
                    cartItemsList.appendChild(li);
                });
            }
            cartTotalPrice.textContent = total.toLocaleString();
        }
    }

    updateCartUI();

    // 3. Add to Cart Buttons (Reads actual displayed price automatically)
    const addButtons = document.querySelectorAll('.add-to-cart');
    addButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.card');
            
            // Get product title from the card's <h3> or data-name
            const name = card ? card.querySelector('h3').textContent.trim() : button.getAttribute('data-name');
            
            // Extract numbers directly from the displayed <p class="price">
            let price = 0;
            if (card && card.querySelector('.price')) {
                const priceText = card.querySelector('.price').textContent;
                price = parseInt(priceText.replace(/[^0-9]/g, ''), 10) || 0;
            } else {
                price = parseInt(button.getAttribute('data-price'), 10) || 0;
            }

            cart.push({ name, price });
            localStorage.setItem('tripleFCartItems', JSON.stringify(cart));
            updateCartUI();

            // Visual button feedback
            const originalText = button.textContent;
            button.textContent = "✓ Added!";
            button.style.backgroundColor = "#16a34a";

            setTimeout(() => {
                button.textContent = originalText;
                button.style.backgroundColor = "";
            }, 1000);
        });
    });

    // 4. Open & Close Cart Modal
    if (openCartBtn && cartModal) {
        openCartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            updateCartUI();
            cartModal.classList.add('show');
        });
    }

    if (closeCartBtn && cartModal) {
        closeCartBtn.addEventListener('click', () => {
            cartModal.classList.remove('show');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('show');
        }
    });

    // 5. Clear Cart & WhatsApp Checkout
    const clearCartBtn = document.getElementById('clear-cart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            cart = [];
            localStorage.removeItem('tripleFCartItems');
            updateCartUI();
        });
    }

    const whatsappOrderBtn = document.getElementById('whatsapp-order');
    if (whatsappOrderBtn) {
        whatsappOrderBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert("Please add at least one item to your cart first!");
                return;
            }
            let message = "Hello Triple F Electronics, I would like to inquire about:\n";
            let total = 0;
            cart.forEach((item, index) => {
                message += `${index + 1}. ${item.name} - KES ${item.price.toLocaleString()}\n`;
                total += item.price;
            });
            message += `\nTotal: KES ${total.toLocaleString()}`;

            // Universal WhatsApp send link (works on both PC WhatsApp Web and Mobile)
            const whatsappUrl = "https://whatsapp.com" + encodeURIComponent(message);
            window.open(whatsappUrl, "_blank");

        });
    }

    // 6. Contact / Repair Form Submission Handler
    const contactForm = document.getElementById('contact-form');
    const feedbackMsg = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const service = document.getElementById('service-type').value;

            feedbackMsg.style.color = "#16a34a";
            feedbackMsg.textContent = `Thank you, ${name}! Your ${service} request has been received by Triple F Electronics. We will call you shortly.`;
            contactForm.reset();
        });
    }
});
