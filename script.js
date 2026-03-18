/**
 * Rakesh Kumar Uppalapati - Premium Personal Portfolio
 * Enhanced Apple-Grade Vanilla JavaScript Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Check if device is touch or has no pointer
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // ==========================================
    // 1. Elegant Preloader
    // ==========================================
    const loader = document.getElementById('loader');
    const progressBar = document.querySelector('.progress-bar');
    
    // Simulate smart loading sequence
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('hidden');
                setTimeout(() => {
                    loader.style.display = 'none';
                    initHeroAnimations();
                }, 800); // Wait for transition out
            }, 400);
        } else {
            // Non-linear progress simulation for more premium feel
            const increment = width < 40 ? Math.random() * 20 : Math.random() * 10;
            width += increment;
            if (width > 100) width = 100;
            if(progressBar) progressBar.style.width = width + '%';
        }
    }, 120);

    // ==========================================
    // 2. Premium Custom Cursor (Mix-blend-mode)
    // ==========================================
    const cursorDot = document.querySelector('.cursor-dot');
    
    // Apply cursor logic only for non-touch devices
    if (!isTouchDevice && cursorDot) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            
            // Fast follow using native getAnimations for performance
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
        });
        
        // Add hover expanding effect to interactive elements
        const clickables = document.querySelectorAll('a, button, input, textarea, .project-card, .skill-card, .contact-item');
        
        clickables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // ==========================================
    // 3. Magnetic UI Elements (Premium Interaction)
    // ==========================================
    if (!isTouchDevice) {
        // Select elements to become magnetic
        const magneticElements = document.querySelectorAll('.btn, .social-icon, .icon-circle, .hamburger');
        
        magneticElements.forEach(el => {
            // Add utility class for base transitions
            el.classList.add('magnetic');
            
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                // Spring strength multiplier (lower is subtler)
                const multiplier = el.classList.contains('btn') ? 0.25 : 0.4;
                
                el.style.transform = `translate(${x * multiplier}px, ${y * multiplier}px)`;
                
                // Optional: Magnetic text/icon inside the button
                const child = el.querySelector('i') || el.querySelector('span');
                if (child && !el.classList.contains('hamburger')) {
                    child.style.transform = `translate(${x * (multiplier * 0.5)}px, ${y * (multiplier * 0.5)}px)`;
                    child.style.transition = 'none';
                }
            });
            
            el.addEventListener('mouseleave', () => {
                // Reset transforms on mouse leave using default smooth CSS transitions
                el.style.transform = `translate(0px, 0px)`;
                
                const child = el.querySelector('i') || el.querySelector('span');
                if (child) {
                    child.style.transform = `translate(0px, 0px)`;
                    child.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
                }
            });
        });
    }

    // ==========================================
    // 4. Parallax Background Smooth Scroll
    // ==========================================
    const bgOrbs = document.querySelectorAll('.glow-orb');
    let lastKnownScrollPosition = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        lastKnownScrollPosition = window.scrollY;
        
        if (!ticking) {
            window.requestAnimationFrame(() => {
                // Background Orbs Parallax
                bgOrbs.forEach((orb, index) => {
                    // Different speed multiplier per orb for depth
                    const speed = (index + 1) * -0.05; 
                    orb.style.transform = `translateY(${lastKnownScrollPosition * speed}px)`;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    });

    // ==========================================
    // 5. Navbar Scrolled State & Mobile Menu
    // ==========================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('backToTop');
    
    // Efficient Navbar Scroll Event
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // Navbar glassmorphism
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Back to top
        if (scrollY > 600) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
        
        // Dynamic Active Links mapping
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // 1/3 viewport threshold
            if (scrollY >= (sectionTop - window.innerHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinksItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
    
    // Mobile Menu Toggle logic
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Toggle body scroll locking when menu is open
        if(navLinks.classList.contains('active')){
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });
    
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // ==========================================
    // 6. Smooth Hardware Accelerated Typing
    // ==========================================
    const typedTextSpan = document.querySelector(".typed-text");
    const textArray = [
        "Frontend Developer.",
        "UI Engineer.",
        "React Specialist.",
        "Design Optimizer."
    ];
    const typingDelay = 80; // Faster professional typing
    const erasingDelay = 40;
    const newTextDelay = 2500; // Time reading text
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (!typedTextSpan) return;
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (!typedTextSpan) return;
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 500);
        }
    }

    function initHeroAnimations() {
        if(textArray.length) setTimeout(type, 600);
        
        // Trigger refined Apple-spring reveals
        const heroReveals = document.querySelectorAll('.hero .reveal-fade-up');
        heroReveals.forEach((el, i) => {
            setTimeout(() => {
                el.classList.add('is-visible');
            }, i * 150); // Stagger hero elements individually
        });
    }

    // ==========================================
    // 7. Refined Intersection Observer Reveal
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-fade-up:not(.hero .reveal-fade-up)');
    
    const revealOptions = {
        threshold: 0.1, // Trigger earlier
        rootMargin: "0px 0px -5% 0px"
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================
    // 8. Dynamic 3D Card Tilt (Top 1% UI feel)
    // ==========================================
    const tiltElements = document.querySelectorAll('.tilt-element, .project-card');
    
    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            if (isTouchDevice) return;
            
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;  
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Ultra-smooth shallow rotation
            const rotateX = ((y - centerY) / centerY) * -6; 
            const rotateY = ((x - centerX) / centerX) * 6;
            
            // Highlight effect follow logic
            let highlight = element.querySelector('.tilt-highlight');
            if(!highlight) {
                highlight = document.createElement('div');
                highlight.className = 'tilt-highlight';
                highlight.style.position = 'absolute';
                highlight.style.top = '0';
                highlight.style.left = '0';
                highlight.style.width = '100%';
                highlight.style.height = '100%';
                highlight.style.background = 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 60%)';
                highlight.style.pointerEvents = 'none';
                highlight.style.zIndex = '10';
                highlight.style.transition = 'opacity 0.3s ease';
                element.style.position = 'relative';
                // avoid overflow hiding if possible or limit to inner div
                element.appendChild(highlight);
            }
            
            highlight.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 60%)`;
            highlight.style.opacity = '1';

            element.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
        });
        
        element.addEventListener('mouseleave', () => {
            if (isTouchDevice) return;
            element.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            
            const highlight = element.querySelector('.tilt-highlight');
            if(highlight) {
                highlight.style.opacity = '0';
            }
        });
    });

    // ==========================================
    // 9. Contact Form Premium State Handlers
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.querySelector('.success-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            // Disable and animated state
            btn.innerHTML = '<span class="fa-solid fa-circle-notch fa-spin"></span>&nbsp;&nbsp;Sending Securely...';
            btn.disabled = true;
            btn.style.opacity = '0.7';
            
            setTimeout(() => {
                contactForm.reset();
                successMessage.classList.remove('hidden');
                
                // Form input reset float states manually if they are floating
                const inputs = contactForm.querySelectorAll('.form-control');
                inputs.forEach(input => input.blur());
                
                btn.innerHTML = originalText;
                btn.disabled = false;
                btn.style.opacity = '1';
                
                setTimeout(() => {
                    successMessage.classList.add('hidden');
                }, 4000);
            }, 1800);
        });
    }

    // Set dynamic year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});
