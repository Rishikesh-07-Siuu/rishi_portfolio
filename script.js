// ===================================
// SMOOTH SCROLLING
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// NAVBAR SCROLL BEHAVIOR
// ===================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Update active nav link
    updateActiveNavLink();
    
    lastScroll = currentScroll;
});

// Update active navigation link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===================================
// MOBILE MENU TOGGLE
// ===================================
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
        }
    });
}

// ===================================
// INTERSECTION OBSERVER FOR FADE-IN
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all project items for fade-in animation
document.querySelectorAll('.project-item, .skill-category, .about-content').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ===================================
// PROJECT HOVER EFFECTS
// ===================================
document.querySelectorAll('.project-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ===================================
// TYPING EFFECT FOR HERO (Optional subtle effect)
// ===================================
function initTypingEffect() {
    const heroRole = document.querySelector('.hero-role');
    if (heroRole) {
        const text = heroRole.textContent;
        heroRole.textContent = '';
        heroRole.style.borderRight = '2px solid var(--accent-teal)';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroRole.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                setTimeout(() => {
                    heroRole.style.borderRight = 'none';
                }, 500);
            }
        }
        
        setTimeout(typeWriter, 300);
    }
}

// Uncomment to enable typing effect
// initTypingEffect();

// ===================================
// COPY EMAIL TO CLIPBOARD
// ===================================
const emailLink = document.querySelector('a[href^="mailto:"]');
if (emailLink) {
    emailLink.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const email = emailLink.href.replace('mailto:', '');
        navigator.clipboard.writeText(email).then(() => {
            // Create temporary notification
            const notification = document.createElement('div');
            notification.textContent = 'Email copied to clipboard!';
            notification.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--accent-teal);
                color: white;
                padding: 1rem 2rem;
                border-radius: 8px;
                font-size: 0.95rem;
                z-index: 9999;
                animation: fadeInOut 2s ease;
            `;
            
            // Add animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes fadeInOut {
                    0%, 100% { opacity: 0; }
                    10%, 90% { opacity: 1; }
                }
            `;
            document.head.appendChild(style);
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
                style.remove();
            }, 2000);
        });
    });
}

// ===================================
// SMOOTH REVEAL ON PAGE LOAD
// ===================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// DYNAMIC YEAR IN FOOTER
// ===================================
const footerText = document.querySelector('.footer p');
if (footerText) {
    const currentYear = new Date().getFullYear();
    footerText.textContent = `© ${currentYear} Enjamuri Rishikesh`;
}

// ===================================
// ACCESSIBILITY: SKIP TO CONTENT
// ===================================
function createSkipLink() {
    const skipLink = document.createElement('a');
    skipLink.href = '#home';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--accent-teal);
        color: white;
        padding: 0.5rem 1rem;
        text-decoration: none;
        z-index: 10000;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
}

createSkipLink();

// ===================================
// PERFORMANCE: LAZY LOAD IMAGES
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
});

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c✨ Portfolio Loaded', 'color: #0f766e; font-size: 14px; font-weight: bold;');
console.log('%cDesigned & Built by Enjamuri Rishikesh', 'color: #6b7280; font-size: 12px;');

// ===================================
// ANALYTICS (Optional)
// ===================================
function trackEvent(eventName, eventData) {
    // Placeholder for analytics tracking
    console.log('Event:', eventName, eventData);
}

// Track project link clicks
document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('click', () => {
        trackEvent('project_link_clicked', {
            project: link.closest('.project-item').querySelector('.project-title').textContent
        });
    });
});

// ===================================
// INITIALIZE
// ===================================
updateActiveNavLink();

// Log initialization
console.log('Portfolio initialized successfully');
<<<<<<< HEAD
=======

>>>>>>> 9af3919a9001df04bc62f3aaf262d46891133d90
