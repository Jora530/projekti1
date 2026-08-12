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

/* --- Olive Drop Game v3 --- */
function initGame() {
    const area = document.getElementById('gameArea');
    const overlay = document.getElementById('gameOverlay');
    const menu = document.getElementById('gameMenu');
    const scoreEl = document.getElementById('gameScore');
    const bestEl = document.getElementById('gameBest');
    const livesEl = document.getElementById('gameLives');
    const levelEl = document.getElementById('gameLevel');
    if (!area || !menu) return;

    let score = 0, lives = 3, combo = 0, playing = false, spawnTimer = null, waveTimer = null;
    let items = [], difficulty = 'easy', spawnMs = 900, bombRate = 0.1, elapsed = 0;
    let level = 1, levelScores = [];
    const best = parseInt(localStorage.getItem('oliveDropBest') || '0');
    bestEl.textContent = best;

    const diffs = {
        easy:   { spawn: 900, bomb: 0.10, lives: 5, label: 'Easy',   emoji: '🌿' },
        medium: { spawn: 650, bomb: 0.18, lives: 3, label: 'Medium', emoji: '⚡' },
        hard:   { spawn: 400, bomb: 0.28, lives: 2, label: 'Hard',   emoji: '🔥' }
    };

    // Difficulty selection
    menu.querySelectorAll('.game-diff-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            difficulty = btn.dataset.diff;
            menu.querySelectorAll('.game-diff-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            setTimeout(() => startGame(), 200);
        });
    });

    area.addEventListener('click', (e) => {
        if (!playing || e.target.closest('.game-menu')) return;
        // Miss click — small penalty
        if (!e.target.closest('.game-olive') && !e.target.closest('.game-bomb') && !e.target.closest('.game-overlay')) {
            combo = 0;
        }
    });

    function startGame() {
        const cfg = diffs[difficulty];
        score = 0; lives = cfg.lives; combo = 0; level = 1; elapsed = 0;
        spawnMs = cfg.spawn; bombRate = cfg.bomb; playing = true;
        levelScores = [];
        scoreEl.textContent = '0';
        livesEl.textContent = '❤️'.repeat(lives);
        levelEl.textContent = cfg.emoji + ' ' + cfg.label;
        overlay.classList.add('hidden');
        area.classList.add('active');
        area.style.background = '#0f1419';
        spawnItem();
        spawnTimer = setInterval(() => { spawnItem(); elapsed += spawnMs / 1000; }, spawnMs);
        // Waves every 20s
        waveTimer = setInterval(() => {
            level++;
            spawnMs = Math.max(200, spawnMs - 60);
            bombRate = Math.min(0.5, bombRate + 0.04);
            levelScores.push(score);
            clearInterval(spawnTimer);
            spawnTimer = setInterval(() => { spawnItem(); }, spawnMs);
            levelEl.textContent = diffs[difficulty].emoji + ' Wave ' + level;
            showWaveNotice();
        }, 20000);
    }

    function stopGame() {
        playing = false; clearInterval(spawnTimer); clearInterval(waveTimer);
        area.classList.remove('active'); area.style.background = '';
        overlay.classList.remove('hidden');
        menu.style.display = 'flex';
        menu.querySelector('h3').textContent = 'Game Over!';
        menu.querySelector('.game-difficulty-btns').innerHTML =
            '<div style="color:rgba(255,255,255,0.8);font-size:1.2rem;margin-bottom:12px;">Score: <strong style="color:#5a7818;font-size:1.8rem;">' + score + '</strong> — Wave ' + level + '</div>' +
            '<div class="game-difficulty-btns">' +
            '<button class="game-diff-btn" data-diff="easy">🌿 Easy</button>' +
            '<button class="game-diff-btn" data-diff="medium">⚡ Medium</button>' +
            '<button class="game-diff-btn" data-diff="hard">🔥 Hard</button>' +
            '</div>';
        // Re-bind
        menu.querySelectorAll('.game-diff-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                difficulty = btn.dataset.diff;
                menu.style.display = 'none';
                setTimeout(() => startGame(), 200);
            });
        });
        if (score > best) { localStorage.setItem('oliveDropBest', score); bestEl.textContent = score; bestEl.classList.add('pop'); }
        menu.querySelectorAll('.game-diff-btn').forEach(b => b.classList.remove('selected'));
        items.forEach(i => i.el.remove()); items = [];
    }

    function spawnItem() {
        if (!playing) return;
        const isBomb = Math.random() < bombRate;
        const el = document.createElement('div');
        const left = 10 + Math.random() * (area.clientWidth - 70);
        const size = 1.6 + Math.random() * 2;
        const speed = Math.max(1, 4 - (spawnMs / 400));

        if (isBomb) {
            el.className = 'game-bomb';
            el.textContent = '💣';
        } else {
            el.className = 'game-olive';
            const types = ['🫒', '🫒', '🫒', '🫒', '🫒', '✨', '⭐'];
            el.textContent = types[Math.floor(Math.random() * types.length)];
        }
        el.style.left = left + 'px';
        el.style.fontSize = size + 'rem';
        el.style.animationDuration = speed + 's';
        const wobble = (Math.random() - 0.5) * 80;
        el.style.setProperty('--wobble', wobble + 'px');

        const item = { el, isBomb, caught: false, pts: 0 };
        if (!isBomb) {
            const t = item.el.textContent;
            item.pts = t === '⭐' ? 8 : t === '✨' ? 5 : 2;
        }
        items.push(item);

        el.addEventListener('click', (e) => {
            if (item.caught || !playing) return;
            item.caught = true; e.stopPropagation();

            if (item.isBomb) {
                lives--; combo = 0;
                livesEl.textContent = '❤️'.repeat(Math.max(0, lives));
                el.classList.add('bomb-hit');
                spawnParticles(el.offsetLeft + 20, el.offsetTop, '💥💥💥', 8, '#ff3333');
                shakeArea();
                if (lives <= 0) { stopGame(); return; }
            } else {
                combo++;
                const mult = combo >= 15 ? 5 : combo >= 10 ? 3 : combo >= 5 ? 2 : 1;
                score += item.pts * mult;
                scoreEl.textContent = score;
                scoreEl.classList.remove('pop'); void scoreEl.offsetWidth; scoreEl.classList.add('pop');
                el.classList.add('caught');
                spawnParticles(el.offsetLeft + 20, el.offsetTop, '🫒', 5, '#5a7818');
                if (combo >= 5) showFloater(el, (combo >= 15 ? '🔥' : '') + combo + 'x +' + (item.pts * mult));
            }
            setTimeout(() => { el.remove(); items = items.filter(i => i !== item); }, 200);
        });

        el.addEventListener('animationend', () => {
            if (!item.caught && playing) {
                if (!item.isBomb) { combo = 0; }
                el.remove(); items = items.filter(i => i !== item);
            }
        });

        area.appendChild(el);
    }

    function spawnParticles(x, y, emojis, count, color) {
        const arr = [...emojis];
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'game-particle';
            p.textContent = arr[i % arr.length];
            p.style.left = x + 'px'; p.style.top = y + 'px';
            p.style.color = i % 3 === 0 ? color : 'transparent';
            p.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
            p.style.setProperty('--px', ((Math.random() - 0.5) * 140) + 'px');
            p.style.setProperty('--py', ((Math.random() - 0.5) * 140 - 50) + 'px');
            area.appendChild(p);
            setTimeout(() => p.remove(), 700);
        }
    }

    function showFloater(el, text) {
        const f = document.createElement('div');
        f.className = 'game-floater';
        f.textContent = text;
        f.style.left = el.style.left;
        f.style.top = '40%';
        area.appendChild(f);
        setTimeout(() => f.remove(), 900);
    }

    function shakeArea() {
        area.classList.add('shake');
        setTimeout(() => area.classList.remove('shake'), 400);
    }

    function showWaveNotice() {
        const n = document.createElement('div');
        n.className = 'game-wave-notice';
        n.innerHTML = '🌊 <strong>Wave ' + level + '</strong>';
        area.appendChild(n);
        setTimeout(() => n.remove(), 1500);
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
