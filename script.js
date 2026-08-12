/* ============================================
   GREEN OLIVE -- Interactive JavaScript
   ============================================ */

const SUPABASE_URL = 'https://wsbnjeliwuvokslcnxlq.supabase.co/rest/v1';
const SUPABASE_KEY = 'sb_publishable_dIXiV6WSUnPh3ETVSgfg8w_pBW5DyYQ';

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initFadeInObserver();
    initCounterAnimation();
    initContactForm();
    initActiveNavLink();
    initHeroShapes();
    initGame();
    initServiceCards();
    initStartupForm();
});

/* --- Sticky Navbar Shadow --- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navbar.classList.remove('scrolled');
                } else {
                    navbar.classList.add('scrolled');
                }
            });
        },
        { threshold: 0 }
    );

    // Observe a sentinel at the very top
    const sentinel = document.createElement('div');
    sentinel.style.position = 'absolute';
    sentinel.style.top = '0';
    sentinel.style.height = '1px';
    sentinel.style.width = '1px';
    document.body.prepend(sentinel);
    observer.observe(sentinel);
}

/* --- Mobile Menu Toggle --- */
function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('open');
        document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !links.contains(e.target) && links.classList.contains('open')) {
            toggle.classList.remove('active');
            links.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
}

/* --- Smooth Scroll Offset for Fixed Nav --- */
function initSmoothScroll() {
    const navHeight = document.querySelector('.navbar')?.offsetHeight || 80;

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });
}

/* --- Active Nav Link on Scroll --- */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = '#' + entry.target.id;
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === id);
                    });
                }
            });
        },
        { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach(section => observer.observe(section));
}

/* --- Fade-in on Scroll --- */
function initFadeInObserver() {
    const elements = document.querySelectorAll('.fade-in');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    elements.forEach(el => observer.observe(el));
}

/* --- Animated Counter --- */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    if (!counters.length) return;

    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 2000;
        const start = performance.now();

        const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

        const update = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutCubic(progress);
            const current = Math.floor(easedProgress * target);

            el.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target.toLocaleString();
            el.classList.add('animated');
            }
        };

        requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach(counter => observer.observe(counter));
}

/* --- Contact Form --- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const company = form.company.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !message) {
            showFeedback(feedback, 'Please fill in all required fields.', 'error');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showFeedback(feedback, 'Please enter a valid email address.', 'error');
            return;
        }

        // Simulate submission
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1200));

        showFeedback(feedback, 'Thank you! Your message has been sent. We\'ll get back to you soon.', 'success');
        form.reset();
        btn.textContent = originalText;
        btn.disabled = false;

        // Clear feedback after a while
        setTimeout(() => {
            feedback.style.display = 'none';
        }, 5000);
    });
}

function showFeedback(el, msg, type) {
    el.textContent = msg;
    el.className = 'form-feedback ' + type;
    el.style.display = 'block';
}

/* --- Hero Floating Shapes --- */
function initHeroShapes() {
    const container = document.getElementById('heroShapes');
    if (!container) return;

    for (let i = 0; i < 5; i++) {
        const shape = document.createElement('div');
        shape.className = 'hero-shape';
        container.appendChild(shape);
    }
}

/* --- Service Cards Click-to-Expand --- */
function initServiceCards() {
    const cards = document.querySelectorAll('.service-card, .about-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const wasExpanded = card.classList.contains('expanded');
            // Close all
            cards.forEach(c => c.classList.remove('expanded'));
            // Toggle clicked
            if (!wasExpanded) card.classList.add('expanded');
        });
    });
}

/* --- Catch the Olive Game --- */
function initGame() {
    const area = document.getElementById('gameArea');
    const overlay = document.getElementById('gameOverlay');
    const startBtn = document.getElementById('gameStart');
    const scoreEl = document.getElementById('gameScore');
    const bestEl = document.getElementById('gameBest');
    if (!area || !startBtn) return;

    let score = 0;
    let best = parseInt(localStorage.getItem('greenOliveBest') || '0');
    let playing = false;
    let spawnTimer = null;
    let olives = [];
    let combo = 0;

    bestEl.textContent = best;

    startBtn.addEventListener('click', () => {
        if (playing) {
            stopGame();
        } else {
            startGame();
        }
    });

    function startGame() {
        score = 0;
        combo = 0;
        playing = true;
        scoreEl.textContent = '0';
        scoreEl.classList.remove('pop');
        overlay.classList.add('hidden');
        area.classList.add('active');
        startBtn.textContent = 'Stop';
        spawnOlive();
        spawnTimer = setInterval(spawnOlive, 900);
    }

    function stopGame() {
        playing = false;
        clearInterval(spawnTimer);
        area.classList.remove('active');
        overlay.classList.remove('hidden');
        overlay.querySelector('.game-overlay-text').textContent =
            'Game Over! Score: ' + score + (score >= best && score > 0 ? ' 🏆 New Best!' : '') + ' — Click Start to play again';
        startBtn.textContent = 'Start Game';
        if (score > best) {
            best = score;
            bestEl.textContent = best;
            bestEl.classList.add('pop');
            setTimeout(() => bestEl.classList.remove('pop'), 400);
            localStorage.setItem('greenOliveBest', best);
        }
        // Clean up remaining olives
        olives.forEach(o => o.el.remove());
        olives = [];
    }

    function spawnOlive() {
        if (!playing) return;
        const el = document.createElement('div');
        el.className = 'game-olive';
        el.textContent = '🫒';
        const left = Math.random() * (area.clientWidth - 50);
        const size = 1.4 + Math.random() * 1.6;
        const duration = 2 + Math.random() * 2;
        el.style.left = left + 'px';
        el.style.fontSize = size + 'rem';
        el.style.animationDuration = duration + 's';
        const olive = { el, caught: false };
        olives.push(olive);

        el.addEventListener('click', (e) => {
            if (olive.caught) return;
            olive.caught = true;
            e.stopPropagation();
            combo++;
            const points = combo >= 5 ? 3 : combo >= 3 ? 2 : 1;
            score += points;
            scoreEl.textContent = score;
            scoreEl.classList.remove('pop');
            void scoreEl.offsetWidth;
            scoreEl.classList.add('pop');
            el.classList.add('caught');

            // Combo text
            if (combo >= 3) {
                const comboEl = document.createElement('div');
                comboEl.className = 'game-combo';
                comboEl.textContent = combo >= 5 ? '🔥 ' + combo + 'x!' : '+' + points;
                comboEl.style.left = left + 'px';
                comboEl.style.top = (el.offsetTop || 100) + 'px';
                area.appendChild(comboEl);
                setTimeout(() => comboEl.remove(), 1000);
            }

            setTimeout(() => {
                el.remove();
                olives = olives.filter(o => o !== olive);
            }, 300);
        });

        // Missed
        el.addEventListener('animationend', () => {
            if (!olive.caught) {
                combo = 0;
                el.classList.add('missed');
                setTimeout(() => {
                    el.remove();
                    olives = olives.filter(o => o !== olive);
                }, 400);
            }
        });

        area.appendChild(el);
    }
}

/* --- Startup Lab Form --- */
function initStartupForm() {
    const form = document.getElementById('startupForm');
    const feedback = document.getElementById('startupFeedback');
    if (!form || !feedback) return;

    // Stage options — clickable cards
    const stageOptions = document.getElementById('stageOptions');
    const stageInput = document.getElementById('s-stage');
    const stageExplanation = document.getElementById('stageExplanation');
    const stageInfo = {
        idea: '💡 <strong>Just an idea:</strong> You\'re in the perfect spot! We\'ll help you validate your idea, research the market, and figure out if people actually want what you\'re building — before you spend a cent.',
        building: '🛠️ <strong>Building the product:</strong> Great progress! We\'ll guide you on building an MVP, finding early testers, setting up your tech stack, and avoiding the mistakes most first-time founders make.',
        launched: '🚀 <strong>Already launched:</strong> You\'ve shipped — now let\'s grow. We\'ll help you with user acquisition, retention strategies, pricing optimization, and preparing for your first funding round.',
        scaling: '📈 <strong>Scaling up:</strong> Time to go big. We\'ll connect you with growth frameworks, team-building strategies, operational systems, and investor networks to take you to the next level.'
    };

    if (stageOptions && stageInput && stageExplanation) {
        stageOptions.addEventListener('click', (e) => {
            const option = e.target.closest('.stage-option');
            if (!option) return;

            const val = option.dataset.value;

            // Toggle: if already selected, deselect
            if (option.classList.contains('selected')) {
                option.classList.remove('selected');
                stageInput.value = '';
                stageExplanation.classList.remove('visible');
                return;
            }

            // Select this one, deselect others
            stageOptions.querySelectorAll('.stage-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            stageInput.value = val;
            stageExplanation.innerHTML = stageInfo[val];
            stageExplanation.classList.add('visible');
        });
    }

    // Benefit cards — click to expand
    const benefitCards = form.closest('.startup-grid').querySelectorAll('.startup-benefit-card');
    benefitCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('expanded');
        });
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const idea = form.idea.value.trim();
        const stage = form.stage.value;

        if (!name || !email || !stage) {
            showFeedback(feedback, 'Please fill in all required fields.', 'error');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showFeedback(feedback, 'Please enter a valid email address.', 'error');
            return;
        }

        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Joining...';
        btn.disabled = true;

        try {
            const res = await fetch(SUPABASE_URL + '/startup_lab', {
                method: 'POST',
                headers: {
                    'apikey': SUPABASE_KEY,
                    'Authorization': 'Bearer ' + SUPABASE_KEY,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=minimal'
                },
                body: JSON.stringify({ name, email, idea: idea || null, stage })
            });

            if (!res.ok) {
                const err = await res.text();
                throw new Error(err);
            }

            showFeedback(feedback,
                '🎉 Welcome aboard, ' + name.split(' ')[0] + '! Check your inbox — we\'ve sent your Startup Lab starter kit.',
                'success');
            form.reset();
            stageOptions.querySelectorAll('.stage-option').forEach(o => o.classList.remove('selected'));
            stageExplanation.classList.remove('visible');
        } catch (err) {
            showFeedback(feedback, 'Something went wrong. Please try again later.', 'error');
            console.error('Supabase error:', err);
        }

        btn.textContent = originalText;
        btn.disabled = false;

        setTimeout(() => {
            feedback.style.display = 'none';
        }, 6000);
    });
}
