/* ==========================================================================
   TRON: LEGACY INTERACTIVE GRID ROUTINES
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Core Modules
    initThemeProtocol();
    initTypewriterConsole();
    initGridCanvas();
    initNavigationObserver();
    initScrollReveal();
    initInteractiveDisc();
});

/* --- Theme Protocol Selector (USER vs CLU) --- */
function initThemeProtocol() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const btnText = toggleBtn.querySelector('.btn-text');
    const root = document.documentElement;

    // Load saved protocol
    const activeProtocol = localStorage.getItem('grid-protocol') || 'cyan';
    if (activeProtocol === 'orange') {
        root.classList.remove('theme-cyan');
        root.classList.add('theme-orange');
        btnText.textContent = 'CLU';
        const discText = document.querySelector('.disc-core-text');
        if (discText) discText.textContent = 'CLU';
    } else {
        root.classList.remove('theme-orange');
        root.classList.add('theme-cyan');
        btnText.textContent = 'USER';
        const discText = document.querySelector('.disc-core-text');
        if (discText) discText.textContent = 'USER';
    }

    toggleBtn.addEventListener('click', () => {
        // Toggle class
        if (root.classList.contains('theme-orange')) {
            root.classList.remove('theme-orange');
            root.classList.add('theme-cyan');
            btnText.textContent = 'USER';
            const discText = document.querySelector('.disc-core-text');
            if (discText) discText.textContent = 'USER';
            localStorage.setItem('grid-protocol', 'cyan');
        } else {
            root.classList.remove('theme-cyan');
            root.classList.add('theme-orange');
            btnText.textContent = 'CLU';
            const discText = document.querySelector('.disc-core-text');
            if (discText) discText.textContent = 'CLU';
            localStorage.setItem('grid-protocol', 'orange');
        }
        
        // Trigger particle flash on theme switch
        createFlashEffect();
    });
}

// Particle flash on theme swap to simulate grid reformat
function createFlashEffect() {
    const flash = document.createElement('div');
    flash.style.position = 'fixed';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100vw';
    flash.style.height = '100vh';
    flash.style.backgroundColor = 'var(--accent-primary)';
    flash.style.opacity = '0.15';
    flash.style.zIndex = '9999';
    flash.style.pointerEvents = 'none';
    flash.style.transition = 'opacity 0.6s ease-out';
    document.body.appendChild(flash);
    
    setTimeout(() => {
        flash.style.opacity = '0';
        setTimeout(() => flash.remove(), 600);
    }, 50);
}

/* --- Terminal Typewriter Logic --- */
function initTypewriterConsole() {
    const consoleBody = document.getElementById('typewriter-console');
    if (!consoleBody) return;

    // Command log details to write
    const logEntries = [
        { type: 'cmd', text: 'init_handshake --user="HARIHARAN_S"' },
        { type: 'res', text: '// HANDSHAKE ESTABLISHED // SECURE CONNECTION' },
        { type: 'cmd', text: 'load_core_modules --skills' },
        { type: 'res', text: '// MANUAL TESTING [OK] // AUTOMATION [OK] // API [OK]' },
        { type: 'cmd', text: 'check_status' },
        { type: 'pulse-res', text: '// CURRENT STATUS: PURSUING MCA [GRAD: 2026]' }
    ];

    // Clear static HTML
    consoleBody.innerHTML = '';

    let entryIndex = 0;
    
    function typeNextLine() {
        if (entryIndex >= logEntries.length) return;

        const entry = logEntries[entryIndex];
        const line = document.createElement('p');

        if (entry.type === 'cmd') {
            const promptSpan = document.createElement('span');
            promptSpan.className = 'prompt';
            promptSpan.textContent = '$ ';
            line.appendChild(promptSpan);

            const textSpan = document.createElement('span');
            line.appendChild(textSpan);
            
            // Type command character by character
            let charIndex = 0;
            const timer = setInterval(() => {
                if (charIndex < entry.text.length) {
                    textSpan.textContent += entry.text.charAt(charIndex);
                    charIndex++;
                } else {
                    clearInterval(timer);
                    entryIndex++;
                    setTimeout(typeNextLine, 350);
                }
            }, 30);
        } else {
            // Response prints instantly
            line.className = entry.type === 'pulse-res' ? 'response neon-pulse-text' : 'response';
            line.textContent = entry.text;
            consoleBody.appendChild(line);
            entryIndex++;
            setTimeout(typeNextLine, 500);
        }

        if (entry.type === 'cmd') {
            consoleBody.appendChild(line);
        }
    }

    typeNextLine();
}

/* --- HTML5 Interactive Perspective Grid --- */
let mouseX = 0;
let mouseY = 0;
let targetMouseX = 0;
let targetMouseY = 0;

function initGridCanvas() {
    const canvas = document.getElementById('grid-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    window.addEventListener('mousemove', (e) => {
        targetMouseX = (e.clientX - width / 2) / (width / 2); // -1 to 1
        targetMouseY = (e.clientY - height / 2) / (height / 2); // -1 to 1
    });

    // Light Ribbon objects
    const ribbons = [];
    const maxRibbons = 12;

    class LightRibbon {
        constructor() {
            this.reset();
            // Start at random coordinates along the timeline path
            this.progress = Math.random();
        }

        reset() {
            // Vertical index to trace: matches our radiating perspective rays
            this.rayIndex = Math.floor(Math.random() * 24); 
            this.progress = 0;
            this.speed = 0.003 + Math.random() * 0.005;
            this.length = 0.08 + Math.random() * 0.15;
            this.width = 1.5 + Math.random() * 2;
        }

        update() {
            this.progress += this.speed;
            if (this.progress > 1) {
                this.reset();
            }
        }
    }

    for (let i = 0; i < maxRibbons; i++) {
        ribbons.push(new LightRibbon());
    }

    function drawGrid() {
        // Clear screen with deep space gradient
        ctx.clearRect(0, 0, width, height);

        // Smooth mouse coordinates for physics drag
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        // Grid Settings
        const vanishingX = width / 2 + mouseX * 60;
        const vanishingY = height * 0.4 + mouseY * 25;
        
        // Fetch current accent colors from CSS styles
        const activeColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim();
        const gridColor = getComputedStyle(document.documentElement).getPropertyValue('--grid-line-color').trim();

        // 1. Draw horizontal perspective lines
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;
        const horizCount = 18;
        for (let i = 0; i <= horizCount; i++) {
            // Quadratic scaling to space lines out as they near bottom
            const ratio = i / horizCount;
            const y = vanishingY + Math.pow(ratio, 2.5) * (height - vanishingY);
            
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        // 2. Draw radiating vertical perspective lines
        const vertCount = 28;
        const rays = []; // Cache coordinates for Ribbon tracer

        for (let i = 0; i <= vertCount; i++) {
            const angleRatio = (i - vertCount / 2) / (vertCount / 2); // -1 to 1
            const targetX = width / 2 + angleRatio * (width * 0.85) + mouseX * 120;
            
            ctx.beginPath();
            ctx.moveTo(vanishingX, vanishingY);
            ctx.lineTo(targetX, height);
            ctx.stroke();

            // Save ray parameters for particles
            rays.push({
                x1: vanishingX,
                y1: vanishingY,
                x2: targetX,
                y2: height
            });
        }

        // 3. Update & Draw Light Ribbons (cycles)
        ribbons.forEach(ribbon => {
            ribbon.update();

            const ray = rays[ribbon.rayIndex];
            if (!ray) return;

            // Interpolate position along the ray
            const pStart = ribbon.progress;
            const pEnd = Math.max(0, ribbon.progress - ribbon.length);

            // Starting point coordinates
            const xStart = ray.x1 + (ray.x2 - ray.x1) * Math.pow(pStart, 2.2);
            const yStart = ray.y1 + (ray.y2 - ray.y1) * Math.pow(pStart, 2.2);

            // Ending point coordinates
            const xEnd = ray.x1 + (ray.x2 - ray.x1) * Math.pow(pEnd, 2.2);
            const yEnd = ray.y1 + (ray.y2 - ray.y1) * Math.pow(pEnd, 2.2);

            // Render ribbon glow trail
            ctx.save();
            ctx.strokeStyle = activeColor;
            ctx.lineWidth = ribbon.width * Math.pow(pStart, 2); // wider as it approaches screen
            ctx.shadowBlur = 12 * pStart;
            ctx.shadowColor = activeColor;
            ctx.lineCap = 'round';

            ctx.beginPath();
            ctx.moveTo(xEnd, yEnd);
            ctx.lineTo(xStart, yStart);
            ctx.stroke();
            ctx.restore();
        });

        requestAnimationFrame(drawGrid);
    }

    drawGrid();
}

/* --- Scroll Highlight Navigation Observer --- */
function initNavigationObserver() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    // Smooth scroll trigger
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSec = document.querySelector(targetId);
            if (targetSec) {
                const navHeight = document.getElementById('navbar').offsetHeight;
                window.scrollTo({
                    top: targetSec.offsetTop - navHeight + 5,
                    behavior: 'smooth'
                });
            }
        });
    });

    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // focused view center sweep
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/* --- Modular Scroll Reveal Animation --- */
function initScrollReveal() {
    const targetElements = document.querySelectorAll('.tron-panel, .tron-card, .timeline-node');
    
    const revealObserverOptions = {
        root: null,
        threshold: 0.08,
        rootMargin: '0px 0px -80px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Trigger strengths bar fill animation when the panel enters viewport
                if (entry.target.classList.contains('strengths-panel')) {
                    animateStrengthBars(entry.target);
                }
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    targetElements.forEach(el => {
        el.classList.add('reveal-on-scroll');
        revealObserver.observe(el);
    });
}

// Triggers full layout transition to fill parameter bars
function animateStrengthBars(panel) {
    const fills = panel.querySelectorAll('.param-bar-fill');
    fills.forEach(fill => {
        // Read actual width inline style and trigger layout transition
        const widthVal = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => {
            fill.style.width = widthVal;
        }, 150);
    });
}

/* --- Interactive SVG Identity Disc Effects --- */
function initInteractiveDisc() {
    const disc = document.getElementById('identity-disc');
    const consoleBody = document.getElementById('typewriter-console');
    if (!disc || !consoleBody) return;

    // Array of funny or interesting system scan outputs to show inside console when disc is clicked
    const scans = [
        '// IDENTITY DISC SCANNING: HARIHARAN S // VERIFIED PROGRAM // SECURE PORT',
        '// INTERCEPT DIALOGUE: STATUS STABLE // INTEGRITY: 100% // NO CORRUPTION FOUND',
        '// GRID DIRECTIVE: CLU ACCESS UNAUTHORIZED // Flynn Protocol Active',
        '// DATA_ARRAY: Skills loaded: Java, SQL, Selenium, Postman, manual testing routines.',
        '// DEBUG CONSOLE: Executing test parameters... test suite passed successfully.',
        '// TRON MEMORY LOG: The Grid. A digital frontier. I tried to picture clusters of information...'
    ];

    let scanIdx = 0;

    disc.addEventListener('click', () => {
        // Create custom scanner log element
        const scanLine = document.createElement('p');
        scanLine.className = 'response neon-pulse-text';
        
        // Choose message
        scanLine.textContent = scans[scanIdx];
        consoleBody.appendChild(scanLine);
        
        // Scroll terminal console down
        consoleBody.scrollTop = consoleBody.scrollHeight;
        
        // Advance counter
        scanIdx = (scanIdx + 1) % scans.length;
        
        // Visual compression flash on disc
        disc.style.transform = 'scale(0.9)';
        setTimeout(() => {
            disc.style.transform = '';
        }, 120);
    });
}
