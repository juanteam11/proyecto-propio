// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = '#ffffff';
        navbar.style.backdropFilter = 'none';
    }
});

// Animate service cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards
document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe about section stats
    const stats = document.querySelectorAll('.stat');
    stats.forEach((stat, index) => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(20px)';
        stat.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(stat);
    });
});

// Contact form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelector('input[type="text"]:nth-of-type(2)').value;
        const message = this.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Thank you! Your message has been sent successfully.', 'success');
        this.reset();
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification function
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${type === 'success' ? '#38A169' : type === 'error' ? '#E53E3E' : '#3182CE'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Slide in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Add loading animation to CTA button
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function(e) {
        // Only add animation if it's not an anchor link
        if (!this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            
            const originalText = this.textContent;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.style.pointerEvents = 'none';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.pointerEvents = 'auto';
            }, 2000);
        }
    });
}

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
        }, 500);
    }
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const speed = scrolled * 0.5;
        hero.style.transform = `translateY(${speed}px)`;
    }
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Observe stats for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('h3');
            const targetValue = parseInt(statNumber.textContent);
            animateCounter(statNumber, targetValue);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const statElements = document.querySelectorAll('.stat');
    statElements.forEach(stat => {
        statsObserver.observe(stat);
    });
});

// Add hover effect to service cards and expandable functionality
document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        // Only add hover effect if card is not expandable
        if (!card.classList.contains('expandable')) {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        }
    });
});

// Expandable service cards functionality
document.addEventListener('DOMContentLoaded', () => {
    const expandableCards = document.querySelectorAll('.service-card.expandable');
    
    expandableCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close other expanded cards
            expandableCards.forEach(otherCard => {
                if (otherCard !== this && otherCard.classList.contains('expanded')) {
                    otherCard.classList.remove('expanded');
                }
            });
            
            // Toggle current card
            this.classList.toggle('expanded');
            
            // Scroll to card if expanded and on mobile
            if (this.classList.contains('expanded') && window.innerWidth <= 768) {
                setTimeout(() => {
                    this.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center'
                    });
                }, 300);
            }
        });
        
        // Add keyboard support
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // Add ARIA attributes for accessibility
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-expanded', 'false');
        
        // Update aria-expanded when card is toggled
        const observer = new MutationObserver(() => {
            card.setAttribute('aria-expanded', card.classList.contains('expanded'));
        });
        
        observer.observe(card, {
            attributes: true,
            attributeFilter: ['class']
        });
    });
});

// Quote Form Functionality
document.addEventListener('DOMContentLoaded', () => {
    const quoteForm = document.getElementById('quoteForm');
    const projectDescription = document.getElementById('projectDescription');
    const charCounter = document.querySelector('.char-counter');
    
    // Character counter for project description
    if (projectDescription && charCounter) {
        projectDescription.addEventListener('input', function() {
            const currentLength = this.value.length;
            const maxLength = 1000;
            charCounter.textContent = `${currentLength} / ${maxLength} caracteres`;
            
            if (currentLength > maxLength * 0.9) {
                charCounter.style.color = '#E53E3E';
            } else if (currentLength > maxLength * 0.7) {
                charCounter.style.color = '#D69E2E';
            } else {
                charCounter.style.color = 'var(--dark-gray)';
            }
            
            // Limit characters
            if (currentLength > maxLength) {
                this.value = this.value.substring(0, maxLength);
                charCounter.textContent = `${maxLength} / ${maxLength} caracteres`;
            }
        });
    }
    
    // Quote form submission
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {
                clientName: formData.get('clientName'),
                clientEmail: formData.get('clientEmail'),
                clientPhone: formData.get('clientPhone'),
                clientAddress: formData.get('clientAddress'),
                serviceType: formData.get('serviceType'),
                urgency: formData.get('urgency'),
                budget: formData.get('budget'),
                projectDescription: formData.get('projectDescription'),
                privacyAccept: formData.get('privacyAccept'),
                newsletter: formData.get('newsletter')
            };
            
            // Validation
            const requiredFields = ['clientName', 'clientEmail', 'clientPhone', 'clientAddress', 'serviceType', 'urgency', 'projectDescription'];
            let isValid = true;
            let firstErrorField = null;
            
            requiredFields.forEach(field => {
                const element = document.getElementById(field);
                if (!data[field] || data[field].trim() === '') {
                    element.style.borderColor = '#E53E3E';
                    element.style.boxShadow = '0 0 0 3px rgba(229, 62, 62, 0.1)';
                    if (!firstErrorField) firstErrorField = element;
                    isValid = false;
                } else {
                    element.style.borderColor = 'var(--medium-gray)';
                    element.style.boxShadow = 'none';
                }
            });
            
            // Email validation
            if (data.clientEmail && !isValidEmail(data.clientEmail)) {
                const emailField = document.getElementById('clientEmail');
                emailField.style.borderColor = '#E53E3E';
                emailField.style.boxShadow = '0 0 0 3px rgba(229, 62, 62, 0.1)';
                if (!firstErrorField) firstErrorField = emailField;
                isValid = false;
                showNotification('Por favor, introduce una dirección de email válida', 'error');
            }
            
            // Privacy policy validation
            if (!data.privacyAccept) {
                showNotification('Debes aceptar la política de privacidad para continuar', 'error');
                document.getElementById('privacyAccept').parentElement.style.color = '#E53E3E';
                isValid = false;
            } else {
                document.getElementById('privacyAccept').parentElement.style.color = 'var(--dark-gray)';
            }
            
            if (!isValid) {
                if (firstErrorField) {
                    firstErrorField.focus();
                    firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                showNotification('Por favor, completa todos los campos obligatorios correctamente', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = document.querySelector('.quote-submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual submission logic)
            setTimeout(() => {
                // Create email content
                const emailContent = createEmailContent(data);
                
                // Log the form data (in a real application, you would send this to your server)
                console.log('Formulario de presupuesto enviado:', data);
                console.log('Contenido del email:', emailContent);
                
                // Show success message
                showNotification(
                    '¡Gracias! Tu solicitud de presupuesto ha sido enviada correctamente. Te responderemos en menos de 24 horas.',
                    'success'
                );
                
                // Reset form
                this.reset();
                charCounter.textContent = '0 / 1000 caracteres';
                charCounter.style.color = 'var(--dark-gray)';
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Scroll to top of form
                document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
                
            }, 2000);
        });
    }
});

// Create formatted email content from form data
function createEmailContent(data) {
    const serviceNames = {
        'construccion': 'Construcción y Mantenimiento',
        'transporte': 'Transporte y Logística',
        'limpieza': 'Limpieza y Servicios Turísticos',
        'empresas': 'Servicios a Empresas',
        'otro': 'Otro'
    };
    
    const urgencyNames = {
        'urgente': 'Urgente (1-3 días)',
        'normal': 'Normal (1-2 semanas)',
        'flexible': 'Flexible (más de 2 semanas)'
    };
    
    return `
=== NUEVA SOLICITUD DE PRESUPUESTO ===

DATOS DEL CLIENTE:
- Nombre: ${data.clientName}
- Email: ${data.clientEmail}
- Teléfono: ${data.clientPhone}
- Dirección: ${data.clientAddress}

DETALLES DEL PROYECTO:
- Tipo de servicio: ${serviceNames[data.serviceType] || data.serviceType}
- Urgencia: ${urgencyNames[data.urgency] || data.urgency}
- Presupuesto aproximado: ${data.budget || 'No especificado'}

DESCRIPCIÓN DEL PROYECTO:
${data.projectDescription}

PREFERENCIAS:
- Acepta política de privacidad: Sí
- Desea recibir newsletter: ${data.newsletter ? 'Sí' : 'No'}

Fecha de solicitud: ${new Date().toLocaleString('es-ES')}
    `.trim();
}

// Phone number formatting (optional enhancement)
function formatPhoneNumber(input) {
    const value = input.value.replace(/\D/g, '');
    let formattedValue = value;
    
    if (value.length >= 9) {
        // Spanish phone number format: XXX XXX XXX
        formattedValue = value.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
    }
    
    input.value = formattedValue;
}

// Add phone formatting to phone input
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('clientPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    }
});

console.log('ProServices website loaded successfully! 🚀');
