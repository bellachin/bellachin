// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});

// Smooth scrolling for anchor links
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

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 15, 35, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(139, 92, 246, 0.4)';
    } else {
        navbar.style.background = 'rgba(15, 15, 35, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(139, 92, 246, 0.3)';
    }
});

// Active navigation link highlighting based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const count = +counter.innerText;
        
        const increment = target / 200;
        
        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(() => animateCounters(), 1);
        } else {
            counter.innerText = target;
        }
    });
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Trigger counter animation when stats section is visible
            if (entry.target.classList.contains('stats')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const elementsToObserve = document.querySelectorAll('.feature-card, .portfolio-item, .stats, section');
    
    elementsToObserve.forEach(element => {
        element.classList.add('fade-in-up');
        observer.observe(element);
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-card');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.1 + (index * 0.05);
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// Form validation and submission (for contact forms)
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        const errorElement = input.parentNode.querySelector('.error-message');
        
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            if (errorElement) {
                errorElement.textContent = 'This field is required';
            }
        } else {
            input.classList.remove('error');
            if (errorElement) {
                errorElement.textContent = '';
            }
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                isValid = false;
                input.classList.add('error');
                if (errorElement) {
                    errorElement.textContent = 'Please enter a valid email address';
                }
            }
        }
    });
    
    return isValid;
}

// Handle form submissions
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(form)) {
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.textContent = 'Thank you! Your message has been sent successfully.';
                successMessage.style.cssText = 
                    background: #10b981;
                    color: white;
                    padding: 1rem;
                    border-radius: 8px;
                    margin-top: 1rem;
                    animation: fadeInUp 0.5s ease;
                ;
                
                form.appendChild(successMessage);
                form.reset();
                
                // Remove success message after 5 seconds
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
            }
        });
    });
});

// Smooth reveal animation for elements
function revealElements() {
    const elements = document.querySelectorAll('.fade-in-up:not(.visible)');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

// Performance optimized scroll listener
let ticking = false;

function updateOnScroll() {
    revealElements();
    ticking = false;
}

window.addEventListener('scroll', function() {
    if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
});

// Loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        revealElements();
    }, 100);
});

// Keyboard navigation accessibility
document.addEventListener('keydown', function(e) {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// Focus trap for mobile navigation
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
    );
    
    const firstFocusableElement = focusableElements[0];
    const lastFocusableElement = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusableElement) {
                    lastFocusableElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusableElement) {
                    firstFocusableElement.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

// Initialize focus trap for navigation when active
document.addEventListener('DOMContentLoaded', function() {
    const navMenu = document.querySelector('.nav-menu');
    
    // Observer for when nav becomes active
    const navObserver = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'class') {
                if (navMenu.classList.contains('active')) {
                    trapFocus(navMenu);
                }
            }
        });
    });
    
    navObserver.observe(navMenu, { attributes: true });
    
    // Initialize star effects
    createStarParticles();
    createInteractiveStars();
    createCosmicCursor();
    addClickStarEffect();
    
    // Initialize falling stars with a small delay to ensure DOM is ready
    setTimeout(() => {
        createFallingStars();
        console.log('Falling stars initialized');
    }, 100);
});

// Create floating star particles (reduced to not overwhelm with falling stars)
function createStarParticles() {
    const starContainer = document.getElementById('starParticles');
    const numStars = 8; // Reduced from 15
    
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.className = 'star-particle';
        
        // Random positioning
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        
        // Random animation delay
        star.style.animationDelay = Math.random() * 6 + 's';
        
        // Random size variation
        const size = Math.random() * 3 + 2; // 2-5px
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        
        starContainer.appendChild(star);
    }
}

// Create interactive stars that follow mouse
function createInteractiveStars() {
    let mouseX = 0;
    let mouseY = 0;
    let stars = [];
    
    // Create interactive star elements
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('div');
        star.className = 'interactive-star';
        star.style.cssText = `
            position: fixed;
            width: 3px;
            height: 3px;
            background: radial-gradient(circle, rgba(139, 92, 246, 0.8) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10;
            transition: all 0.1s ease;
            opacity: 0;
        `;
        document.body.appendChild(star);
        stars.push({
            element: star,
            x: 0,
            y: 0,
            delay: i * 100
        });
    }
    
    // Mouse movement handler
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        stars.forEach((star, index) => {
            setTimeout(() => {
                star.x += (mouseX - star.x) * 0.1;
                star.y += (mouseY - star.y) * 0.1;
                
                star.element.style.left = star.x + 'px';
                star.element.style.top = star.y + 'px';
                star.element.style.opacity = '0.6';
            }, star.delay);
        });
    });
    
    // Hide stars when mouse leaves window
    document.addEventListener('mouseleave', function() {
        stars.forEach(star => {
            star.element.style.opacity = '0';
        });
    });
}

// Create falling stars throughout the page
function createFallingStars() {
    const fallingStarContainer = document.getElementById('fallingStars');
    if (!fallingStarContainer) {
        console.error('Falling stars container not found!');
        return;
    }
    
    console.log('Creating falling stars...');
    const colors = ['white', 'purple', 'blue', 'cyan', 'gold'];
    
    // Create initial batch of falling stars
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createSingleFallingStar(fallingStarContainer, colors);
        }, i * 200); // Stagger initial creation
    }
    
    // Continuously create new falling stars at different rates
    setInterval(() => {
        createSingleFallingStar(fallingStarContainer, colors);
    }, 800); // New star every 800ms
    
    // Create occasional bursts of more stars
    setInterval(() => {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                createSingleFallingStar(fallingStarContainer, colors);
            }, i * 300);
        }
    }, 5000); // Burst every 5 seconds
}

function createSingleFallingStar(container, colors) {
    if (!container) {
        console.error('No container provided for falling star');
        return;
    }
    
    const star = document.createElement('div');
    const colorClass = colors[Math.floor(Math.random() * colors.length)];
    
    // Add twinkle effect to some stars
    const twinkleClass = Math.random() < 0.3 ? ' twinkle' : '';
    star.className = `falling-star ${colorClass}${twinkleClass}`;
    
    // Random horizontal position
    star.style.left = Math.random() * 100 + '%';
    
    // Make stars more visible - larger sizes
    let size;
    if (Math.random() < 0.2) { // 20% chance for larger stars
        size = Math.random() * 3 + 5; // 5-8px
    } else {
        size = Math.random() * 2 + 3; // 3-5px
    }
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    
    // Slower falling for better visibility
    const duration = Math.random() * 4 + 6; // 6-10 seconds
    star.style.animationDuration = duration + 's';
    
    // Some stars have swaying motion
    if (Math.random() < 0.25) { // 25% chance for swaying
        star.style.animationName = 'fallingStarSway' + (twinkleClass ? ', twinkle' : '');
        star.style.animationDuration = (duration + 1) + 's' + (twinkleClass ? ', 1.5s' : '');
        star.style.animationIterationCount = 'infinite' + (twinkleClass ? ', infinite' : '');
    } else {
        star.style.animationName = 'fallingStar' + (twinkleClass ? ', twinkle' : '');
        star.style.animationDuration = duration + 's' + (twinkleClass ? ', 1.5s' : '');
        star.style.animationIterationCount = 'infinite' + (twinkleClass ? ', infinite' : '');
    }
    
    // Shorter delay for quicker visibility
    star.style.animationDelay = Math.random() * 0.5 + 's';
    
    // Ensure star is very visible
    star.style.opacity = '1';
    star.style.zIndex = '999';
    star.style.position = 'absolute';
    
    container.appendChild(star);
    console.log(`Created falling star: ${colorClass}, size: ${size}px, duration: ${duration}s`);
    
    // Remove the star after animation completes
    setTimeout(() => {
        if (star.parentNode) {
            star.parentNode.removeChild(star);
        }
    }, (duration + 2) * 1000);
}

// Cosmic cursor effect
function createCosmicCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'cosmic-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.1s ease;
        mix-blend-mode: screen;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    // Add glow effect on hover over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn, .nav-link, .portfolio-item, .contact-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursor.style.background = 'radial-gradient(circle, rgba(251, 191, 36, 0.5) 0%, transparent 70%)';
            cursor.style.transform = 'scale(1.5)';
        });
        
        element.addEventListener('mouseleave', function() {
            cursor.style.background = 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)';
            cursor.style.transform = 'scale(1)';
        });
    });
}

// Add click star effect
function addClickStarEffect() {
    document.addEventListener('click', function(e) {
        // Create multiple stars on click
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                const star = document.createElement('div');
                star.style.cssText = `
                    position: fixed;
                    left: ${e.clientX}px;
                    top: ${e.clientY}px;
                    width: 4px;
                    height: 4px;
                    background: radial-gradient(circle, rgba(251, 191, 36, 0.9) 0%, transparent 70%);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9998;
                    animation: clickStarBurst 1s ease-out forwards;
                `;
                
                // Random direction for each star
                const angle = (i * 60) + Math.random() * 30 - 15; // Spread stars in different directions
                const distance = Math.random() * 100 + 50;
                
                star.style.setProperty('--angle', angle + 'deg');
                star.style.setProperty('--distance', distance + 'px');
                
                document.body.appendChild(star);
                
                // Remove star after animation
                setTimeout(() => {
                    if (star.parentNode) {
                        star.parentNode.removeChild(star);
                    }
                }, 1000);
            }, i * 50); // Stagger the star creation
        }
    });
}

// Add CSS animation for click stars
const clickStarStyle = document.createElement('style');
clickStarStyle.textContent = `
    @keyframes clickStarBurst {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(
                calc(cos(var(--angle)) * var(--distance)),
                calc(sin(var(--angle)) * var(--distance))
            ) scale(0);
        }
    }
`;
document.head.appendChild(clickStarStyle);
