const navbar = document.querySelector('.navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const footerImage = document.getElementById('footerImage');

const toggleNavbarState = () => {
    if (!navbar) {
        return;
    }
    navbar.classList.toggle('scrolled', window.scrollY > 50);
};

const closeMobileMenu = () => {
    if (!navLinks || !mobileMenuBtn) {
        return;
    }
    navLinks.classList.remove('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (icon) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
};

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (!icon) {
            return;
        }
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    navItems.forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
}

const normalizePath = (path) => {
    const lowered = path.toLowerCase().replace(/\\/g, '/');
    return lowered.replace(/index\.html$/, '').replace(/\/$/, '');
};

const currentPath = normalizePath(window.location.pathname);
navItems.forEach((item) => {
    const href = item.getAttribute('href');
    if (!href) {
        return;
    }
    const linkPath = normalizePath(new URL(href, window.location.href).pathname);
    if (linkPath === currentPath) {
        item.classList.add('nav-current');
    }
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') {
            return;
        }
        const targetElement = document.querySelector(targetId);
        if (!targetElement) {
            return;
        }
        event.preventDefault();
        closeMobileMenu();
        window.scrollTo({
            top: targetElement.offsetTop - 86,
            behavior: 'smooth'
        });
    });
});

const revealElements = document.querySelectorAll('.service-item, .project-item, .stat-item, .culture-item, .timeline-content, .process-step, .info-item, .contact-form, .map-container');
if ('IntersectionObserver' in window && revealElements.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.18 });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
}

const statItems = document.querySelectorAll('.stat-item h3');
if (statItems.length && 'IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }
            const statItem = entry.target;
            const original = statItem.textContent.trim();
            const target = parseInt(original.replace(/[^\d]/g, ''), 10);
            if (Number.isNaN(target)) {
                observer.unobserve(statItem);
                return;
            }
            const suffix = original.includes('%') ? '%' : (original.includes('+') ? '+' : '');
            let current = 0;
            const increment = Math.max(1, Math.ceil(target / 50));

            const timer = window.setInterval(() => {
                current += increment;
                if (current >= target) {
                    statItem.textContent = `${target}${suffix}`;
                    window.clearInterval(timer);
                } else {
                    statItem.textContent = `${current}${suffix}`;
                }
            }, 24);
            observer.unobserve(statItem);
        });
    }, { threshold: 0.5 });

    statItems.forEach((item) => {
        statObserver.observe(item);
    });
}

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.45s ease';
    window.setTimeout(() => {
        document.body.style.opacity = '1';
    }, 80);
});

window.addEventListener('scroll', () => {
    toggleNavbarState();
    if (!footerImage) {
        return;
    }
    const scrollHeight = document.documentElement.scrollHeight;
    const scrollTop = document.documentElement.scrollTop;
    const clientHeight = document.documentElement.clientHeight;
    if (scrollTop + clientHeight >= scrollHeight - 140) {
        footerImage.classList.add('visible');
    }
}, { passive: true });

toggleNavbarState();
