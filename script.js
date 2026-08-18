// ================= TYPING EFFECT ================= 
const typeEffect = () => {
    const roles = ['Data Engineer', 'Software Developer', 'AI Enthusiast', 'Full Stack Developer'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById('typing');
    const speed = isDeleting ? 50 : 100;

    const type = () => {
        const currentRole = roles[roleIndex];

        if (!isDeleting && charIndex < currentRole.length) {
            typingElement.textContent += currentRole.charAt(charIndex);
            charIndex++;
            setTimeout(type, speed);
        } else if (isDeleting && charIndex > 0) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            setTimeout(type, speed);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                roleIndex = (roleIndex + 1) % roles.length;
            }
            setTimeout(type, 1000);
        }
    };

    type();
};

// ================= SMOOTH SCROLL ================= 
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

// ================= ACTIVE NAV LINK ================= 
const updateActiveNav = () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
};

// ================= SCROLL REVEAL ANIMATION ================= 
const revealOnScroll = () => {
    const reveals = document.querySelectorAll('.about-card, .skill, .project-card, .timeline-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInLeft 0.8s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    reveals.forEach(reveal => observer.observe(reveal));
};

// ================= INITIALIZE ON LOAD ================= 
document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
    updateActiveNav();
    revealOnScroll();
});

// ================= SMOOTH FADE IN ON PAGE LOAD ================= 
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});
