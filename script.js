// MUSIC PLAYER (SOOTHING - LOW VOLUME)
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let musicPlaying = false;

if (music) {
    music.volume = 0.15; // VERY LOW VOLUME - NOT ANNOYING!
    
    musicToggle.addEventListener('click', () => {
        if (musicPlaying) {
            music.pause();
            musicToggle.innerHTML = '<i class="fas fa-music"></i><span class="music-text">SOUND OFF</span>';
            musicToggle.style.opacity = '0.7';
        } else {
            music.play().catch(e => console.log('Autoplay prevented'));
            musicToggle.innerHTML = '<i class="fas fa-volume-up"></i><span class="music-text">SOUND ON</span>';
            musicToggle.style.opacity = '1';
        }
        musicPlaying = !musicPlaying;
    });
    
    // Auto-start on user interaction (browsers require this)
    document.body.addEventListener('click', function initAudio() {
        if (!musicPlaying) {
            music.play().catch(e => console.log('User interaction needed'));
            musicToggle.innerHTML = '<i class="fas fa-volume-up"></i><span class="music-text">SOUND ON</span>';
            musicPlaying = true;
            document.body.removeEventListener('click', initAudio);
        }
    }, { once: true });
}

// CUSTOM CURSOR
const cursorGlow = document.querySelector('.cursor-glow');
const cursorDot = document.querySelector('.cursor-dot');

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    cursorDot.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
});

document.querySelectorAll('a, button, .project-card-pro, .social-link, .method').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorDot.style.transform = 'scale(2)';
        cursorGlow.style.transform = 'scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
        cursorDot.style.transform = 'scale(1)';
        cursorGlow.style.transform = 'scale(1)';
    });
});

// NAVBAR SCROLL
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// STATS COUNTER
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numbers = document.querySelectorAll('.stat-number');
            numbers.forEach(num => {
                const target = parseInt(num.getAttribute('data-target'));
                let current = 0;
                const increment = target / 40;
                const updateNumber = () => {
                    if (current < target) {
                        current += increment;
                        num.innerText = Math.floor(current);
                        setTimeout(updateNumber, 20);
                    } else {
                        num.innerText = target;
                    }
                };
                updateNumber();
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// SKILL PROGRESS
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.skill-progress-bar');
            bars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skills-grid').forEach(grid => {
    skillObserver.observe(grid);
});

// PROJECT FILTER
const filterBtns = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project-card-pro');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        projects.forEach(project => {
            if (filter === 'all' || project.getAttribute('data-category') === filter) {
                project.style.display = 'block';
                setTimeout(() => {
                    project.style.opacity = '1';
                    project.style.transform = 'scale(1)';
                }, 10);
            } else {
                project.style.opacity = '0';
                project.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    project.style.display = 'none';
                }, 300);
            }
        });
    });
});

// SMOOTH SCROLL
document.querySelectorAll('.nav-link, .scroll-down').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ACTIVE NAVIGATION
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// FUNCTIONS
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

function scrollToProjects() {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
}

// FORM SUBMISSION
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (form) {
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'SENDING... 🚀';
        submitBtn.disabled = true;
        
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });
            
            if (response.ok) {
                formMessage.innerHTML = '<p style="color: #4ecdc4; padding: 0.8rem; background: rgba(78,205,196,0.1); border-radius: 10px; margin-top: 1rem;">✅ Message sent! I\'ll get back to you soon! 🏆</p>';
                form.reset();
            } else {
                formMessage.innerHTML = '<p style="color: #ff6b6b; padding: 0.8rem; background: rgba(255,107,107,0.1); border-radius: 10px; margin-top: 1rem;">❌ Oops! Something went wrong. Try again?</p>';
            }
        } catch (error) {
            formMessage.innerHTML = '<p style="color: #ff6b6b; padding: 0.8rem; background: rgba(255,107,107,0.1); border-radius: 10px; margin-top: 1rem;">❌ Error. Please try again later.</p>';
        }
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        setTimeout(() => {
            formMessage.innerHTML = '';
        }, 5000);
    });
}

// REVEAL ANIMATION
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card-pro, .project-card-pro, .method, .achieve-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease';
    revealObserver.observe(el);
});

// PARTICLES
function createParticles() {
    const particlesContainer = document.querySelector('.hero-particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(255, 107, 107, ${Math.random() * 0.3})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `floatParticle ${Math.random() * 8 + 4}s infinite`;
        particlesContainer.appendChild(particle);
    }
}

const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes floatParticle {
        0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
        50% { transform: translateY(-30px) translateX(15px); opacity: 0.5; }
    }
`;
document.head.appendChild(particleStyle);
createParticles();

// MOBILE MENU
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('open');
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '60px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = 'var(--dark)';
            navLinks.style.padding = '1.5rem';
            navLinks.style.gap = '1rem';
            navLinks.style.zIndex = '999';
            navLinks.style.textAlign = 'center';
        }
    });
}

// CONSOLE WELCOME
console.log("%c🏆 WELCOME TO AVANI'S PORTFOLIO! 🏆", "color: #ff6b6b; font-size: 16px; font-weight: bold");
console.log("%c3rd Year CSE Student | From Bhilai, CG", "color: #4ecdc4; font-size: 12px");
console.log("%c\"CODE OR DIE\" - Let's build something amazing! 🚀", "color: #feca57; font-size: 12px");