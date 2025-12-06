// ===================================
// Smooth Scroll Navigation
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const nav = document.getElementById('main-nav');
            const mobileToggle = document.getElementById('mobile-menu-toggle');
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        }
    });
});

// ===================================
// Header Scroll Effect
// ===================================
const header = document.getElementById('main-header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===================================
// Mobile Menu Toggle
// ===================================
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mainNav = document.getElementById('main-nav');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    mainNav.classList.toggle('active');
});

// ===================================
// Portfolio Filtering
// ===================================
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            const category = item.getAttribute('data-category');

            if (filterValue === 'all' || category === filterValue) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// ===================================
// Intersection Observer for Animations
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe portfolio items
portfolioItems.forEach(item => {
    item.classList.add('fade-in');
    observer.observe(item);
});

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.classList.add('fade-in');
    observer.observe(card);
});

// ===================================
// Contact Form Handling
// ===================================
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', async e => {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    };

    // Basic validation
    if (!formData.name || !formData.email || !formData.service || !formData.message) {
        showMessage('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showMessage('Por favor, insira um e-mail válido.', 'error');
        return;
    }

    try {
        // IMPORTANT: Configure your email service here
        // Option 1: Use FormSubmit (https://formsubmit.co/)
        // Replace 'your-email@example.com' with your actual email
        // const response = await fetch('https://formsubmit.co/your-email@example.com', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //         'Accept': 'application/json'
        //     },
        //     body: JSON.stringify(formData)
        // });

        // Option 2: Use EmailJS (https://www.emailjs.com/)
        // Follow EmailJS documentation to set up

        // Option 3: Use your own backend server
        // const response = await fetch('YOUR_BACKEND_URL/contact', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify(formData)
        // });

        // For demonstration purposes, we'll simulate a successful submission
        // REMOVE THIS and uncomment one of the options above for production
        await new Promise(resolve => setTimeout(resolve, 1000));

        showMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
        contactForm.reset();
    } catch (error) {
        console.error('Error:', error);
        showMessage('Erro ao enviar mensagem. Por favor, tente novamente.', 'error');
    }
});

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;

    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form-message';
    }, 5000);
}

// ===================================
// Lazy Loading Images
// ===================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===================================
// Performance: Debounce Scroll Events
// ===================================
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function () {
        const context = this,
            args = arguments;
        const later = function () {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll-heavy operations if needed
const debouncedScroll = debounce(() => {
    // Additional scroll operations can go here
});

window.addEventListener('scroll', debouncedScroll);

// ===================================
// Image Modal Functionality
// ===================================
const imageModal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const modalClose = document.getElementById('modal-close');

// Function to open modal
function openModal(imageSrc, imageAlt) {
    modalImage.src = imageSrc;
    modalImage.alt = imageAlt;
    imageModal.classList.add('active');
    document.body.classList.add('modal-open');
}

// Function to close modal
function closeModal() {
    imageModal.classList.remove('active');
    document.body.classList.remove('modal-open');
    // Clear image after animation completes
    setTimeout(() => {
        modalImage.src = '';
        modalImage.alt = '';
    }, 300);
}

// Add click event to all portfolio images
document.addEventListener('DOMContentLoaded', () => {
    const portfolioImages = document.querySelectorAll('.portfolio-image');

    portfolioImages.forEach(image => {
        image.style.cursor = 'pointer';
        image.addEventListener('click', () => {
            openModal(image.src, image.alt);
        });
    });
});

// Close modal on close button click
modalClose.addEventListener('click', closeModal);

// Close modal on overlay click (clicking outside the image)
imageModal.addEventListener('click', e => {
    if (e.target === imageModal) {
        closeModal();
    }
});

// Close modal on ESC key press
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && imageModal.classList.contains('active')) {
        closeModal();
    }
});

// ===================================
// Initialize on Load
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Add any initialization code here
    console.log('Studio Work 3D website loaded successfully');

    // Preload critical images
    const heroImage = document.querySelector('.hero-image');
    if (heroImage && heroImage.complete) {
        heroImage.classList.add('loaded');
    }
});
