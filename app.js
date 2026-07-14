/* --------------------------------------------------
   INTERACTIVE DOCUMENTARY ENGINE - TASK PRIORITIZATION
   Libraries: GSAP, ScrollTrigger, Lenis Smooth Scroll
-------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
    
    // Registra ScrollTrigger con GSAP
    gsap.registerPlugin(ScrollTrigger);

    gsap.registerPlugin(ScrollTrigger);

    // ==========================================
    // 0B. DYNAMIC GLOBAL AURORA BACKGROUND
    // ==========================================
    const globalBg = document.createElement("div");
    globalBg.id = "global-aurora-bg";
    globalBg.className = "global-aurora-container";
    
    const blob1 = document.createElement("div");
    blob1.className = "blob blob-1";
    
    const blob2 = document.createElement("div");
    blob2.className = "blob blob-2";

    const blob3 = document.createElement("div");
    blob3.className = "blob blob-3";

    const blob4 = document.createElement("div");
    blob4.className = "blob blob-4";
    
    const canvasElement = document.createElement("canvas");
    canvasElement.id = "global-particles";
    
    globalBg.appendChild(blob1);
    globalBg.appendChild(blob2);
    globalBg.appendChild(blob3);
    globalBg.appendChild(blob4);
    globalBg.appendChild(canvasElement);
    
    // Inserisce come primo elemento del body (in fondo a tutti gli elementi visivi)
    document.body.insertBefore(globalBg, document.body.firstChild);

    // Definizione dei temi di colore dei blob per ciascun capitolo (4 blob indipendenti)
    const sectionBgThemes = [
        // Capitolo 1: Hero (Viola, Indaco, Blu, Viola Chiaro)
        {
            b1: "rgb(124, 58, 237)",
            b2: "rgb(99, 102, 241)",
            b3: "rgb(59, 130, 246)",
            b4: "rgb(168, 85, 247)"
        },
        // Capitolo 2: L'Illusione (Viola e Magenta Sovraccarico)
        {
            b1: "rgb(139, 92, 246)",
            b2: "rgb(236, 72, 153)",
            b3: "rgb(239, 68, 68)",
            b4: "rgb(124, 58, 237)"
        },
        // Capitolo 3: I Leader (Indaco e Blu)
        {
            b1: "rgb(99, 102, 241)",
            b2: "rgb(59, 130, 246)",
            b3: "rgb(34, 211, 238)",
            b4: "rgb(99, 102, 241)"
        },
        // Capitolo 4: Oltre la Matrice (Blu, Cyan e Sfocature)
        {
            b1: "rgb(59, 130, 246)",
            b2: "rgb(34, 211, 238)",
            b3: "rgb(139, 92, 246)",
            b4: "rgb(59, 130, 246)"
        },
        // Capitolo 5: Il Framework (Cyan, Viola, Indaco)
        {
            b1: "rgb(34, 211, 238)",
            b2: "rgb(124, 58, 237)",
            b3: "rgb(99, 102, 241)",
            b4: "rgb(34, 211, 238)"
        },
        // Capitolo 5: Neuroscienze (Viola, Magenta, Rosso Sinaptico)
        {
            b1: "rgb(124, 58, 237)",
            b2: "rgb(236, 72, 153)",
            b3: "rgb(239, 68, 68)",
            b4: "rgb(219, 39, 119)"
        },
        // Capitolo 6: Storia di Elliot (Blu e Viola Calmo con Allarme Rosso)
        {
            b1: "rgb(59, 130, 246)",
            b2: "rgb(124, 58, 237)",
            b3: "rgb(9, 9, 11)", // oscurato
            b4: "rgb(239, 68, 68)" // allarme rosso
        },
        // Capitolo Finale: Il Messaggio (Viola, Indaco, Blu, Cyan)
        {
            b1: "rgb(124, 58, 237)",
            b2: "rgb(99, 102, 241)",
            b3: "rgb(59, 130, 246)",
            b4: "rgb(34, 211, 238)"
        }
    ];

    const allSections = document.querySelectorAll("section");

    // Imposta i colori iniziali dei blob
    gsap.set(blob1, { backgroundColor: sectionBgThemes[0].b1 });
    gsap.set(blob2, { backgroundColor: sectionBgThemes[0].b2 });
    gsap.set(blob3, { backgroundColor: sectionBgThemes[0].b3 });
    gsap.set(blob4, { backgroundColor: sectionBgThemes[0].b4 });



    // ==========================================
    // 0. SMOOTH SCROLLING (LENIS)
    // ==========================================
    const lenis = new Lenis({
        duration: 1.3,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing fluido progressivo
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sincronizza Lenis con ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // ==========================================
    // 1. CINEMATIC LOADER & HERO ENTRANCE (CHAPTER 1)
    // ==========================================
    const loaderTl = gsap.timeline();

    // Sequenza del Loader: Schermo nero -> bagliore -> tracciamento linea -> rivelazione sfocata -> Mostra Titolo Fisso
    loaderTl
        .to(".loader-bg-glow", {
            opacity: 1,
            duration: 1.4,
            ease: "power2.out"
        })
        .to(".loader-line", {
            left: "100%",
            duration: 1.6,
            ease: "power2.inOut"
        }, "-=1.0")
        .to(".loader-title", {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 0.9,
            ease: "power2.out"
        }, "-=0.6")
        .to(".loader-enter-btn", {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.2");

    // Gestore del Click per sbloccare la presentazione e dissolvere il loader
    const loaderEnterBtn = document.getElementById("btn-loader-enter");
    if (loaderEnterBtn) {
        loaderEnterBtn.addEventListener("click", () => {
            // Rende il bottone non cliccabile durante la transizione per sicurezza
            loaderEnterBtn.style.pointerEvents = "none";
            
            const enterTimeline = gsap.timeline({
                onComplete: () => {
                    document.getElementById("loader").style.display = "none";
                }
            });

            enterTimeline
                // Dissolvenza cinematografica del loader
                .to("#loader", {
                    opacity: 0,
                    duration: 1.2,
                    ease: "power2.inOut"
                })
                // Rivelazione ed animazione d'ingresso degli elementi Hero
                .to(".hero-line", {
                    width: "120px",
                    duration: 1.2,
                    ease: "power3.out"
                }, "-=0.8")
                .to("#hero-head", {
                    opacity: 1,
                    y: 0,
                    duration: 1.1,
                    ease: "power3.out"
                }, "-=0.9")
                .to("#hero-sub", {
                    opacity: 1,
                    y: 0,
                    duration: 1.1,
                    ease: "power3.out"
                }, "-=0.7")
                .to(".scroll-indicator", {
                    opacity: 1,
                    duration: 0.9,
                    ease: "power2.out"
                }, "-=0.5");
        });
    }

    // ==========================================
    // 1B. CANVAS FLOATING PARTICLES (GLOBAL BG)
    // ==========================================
    const canvas = document.getElementById("global-particles");
    const ctx = canvas.getContext("2d");

    let particles = [];
    const particleCount = 95; // densità aumentata per riempire l'intero schermo

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Gamma di colori coordinati per le particelle
    const particleColors = [
        "rgba(168, 85, 247, ",  // Viola
        "rgba(99, 102, 241, ",  // Indaco
        "rgba(59, 130, 246, ",  // Blu
        "rgba(34, 211, 238, "   // Cyan
    ];

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.8; // particelle leggermente più piccole e raffinate
            this.speedX = (Math.random() - 0.5) * 0.2;
            this.speedY = -(Math.random() * 0.25 + 0.08); // deriva lenta verso l'alto
            this.opacity = Math.random() * 0.4 + 0.1;
            this.fadeSpeed = Math.random() * 0.002 + 0.0005;
            this.colorBase = particleColors[Math.floor(Math.random() * particleColors.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Riposiziona se esce dai bordi della pagina
            if (this.y < 0) {
                this.y = canvas.height;
                this.x = Math.random() * canvas.width;
            }
            if (this.x < 0 || this.x > canvas.width) {
                this.speedX = -this.speedX;
            }

            // Pulsazione dell'opacità per simulare lucciole
            this.opacity += this.fadeSpeed;
            if (this.opacity > 0.55 || this.opacity < 0.08) {
                this.fadeSpeed = -this.fadeSpeed;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.colorBase + this.opacity + ")";
            ctx.fill();
        }
    }

    // Inizializzazione particelle
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ==========================================
    // 2. GLOBAL SIDEBAR PROGRESS TRACKER
    // ==========================================
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-item");
    const progressTrack = document.querySelector(".nav-progress-bar");

    // Navigazione al click
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetId = item.getAttribute("data-target");
            const targetSec = document.getElementById(targetId);
            if (targetSec) {
                lenis.scrollTo(targetSec, {
                    offset: 0,
                    duration: 1.5,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
                });
            }
        });
    });

    // Tracciamento attivo delle sezioni (spostato in fondo al file per calcolare correttamente gli offset con i pin)



    // ==========================================
    // 3. CHAPTER 1 — PRIORITIZATION IN TIME MANAGEMENT
    // ==========================================
    const secondaryTasks = document.querySelectorAll(".calendar-row.secondary-task");
    const priorityTasks = document.querySelectorAll(".calendar-row.priority-task");
    const calendarOverlay = document.getElementById("calendar-statement-overlay");
    const statementPart1 = document.getElementById("statement-part1");
    const statementPart2 = document.getElementById("statement-part2");

    let mmIllusion = gsap.matchMedia();

    // Desktop: Pinning and smooth scrub
    mmIllusion.add("(min-width: 1025px)", () => {
        ScrollTrigger.create({
            trigger: "#illusion",
            start: "top top",
            end: "+=900", // Spazio di scorrimento ridotto da 1500 a 900 per richiedere meno scroll
            pin: true,
            scrub: 0.8, // Ridotto da 1.2 a 0.8 per renderlo più immediato e reattivo
            anticipatePin: 1,
            onUpdate: (self) => {
                const p = self.progress;

                // Fase 1: Il calendario rimane integro tra p=0.0 e p=0.25.
                // La dissolvenza e la messa a fuoco avvengono tra p=0.25 e p=0.7.
                let subP = 0;
                if (p > 0.25) {
                    subP = Math.min(1, (p - 0.25) / 0.45); // scala da 0 a 1 tra p=0.25 e p=0.7 (più veloce di prima)
                }
                
                secondaryTasks.forEach(task => {
                    task.style.opacity = 1 - (subP * 0.82); // scende a 0.18
                    task.style.filter = `blur(${subP * 4}px)`; // blur progressivo
                });

                priorityTasks.forEach(task => {
                    task.style.transform = `scale(${1 + (subP * 0.06)})`; // scala fino a 1.06
                    task.style.background = `rgba(168, 85, 247, ${0.01 + (subP * 0.19)})`; // dallo 1% del CSS al 20%
                    task.style.borderColor = `rgba(168, 85, 247, ${0.02 + (subP * 0.63)})`; // dallo 2% del CSS al 65%
                    task.style.borderLeftColor = `rgba(168, 85, 247, ${subP})`; // la barra sinistra sfuma da trasparente a viola
                    task.style.boxShadow = `0 12px 36px rgba(168, 85, 247, ${subP * 0.45}), inset 0 1px 0 0 rgba(255, 255, 255, ${subP * 0.2})`; // bagliore viola

                    // Anima i testi interni (orario e tipo evento) da grigio (#52525B) a viola (#A855F7)
                    const timeSlot = task.querySelector(".time-slot");
                    const eventType = task.querySelector(".event-type");
                    if (timeSlot) {
                        timeSlot.style.color = gsap.utils.interpolate("#52525B", "#A855F7", subP);
                    }
                    if (eventType) {
                        eventType.style.color = gsap.utils.interpolate("#52525B", "#A855F7", subP);
                    }
                });

                // Fase 2 (da 0.40 a 1.0): Rivelazione del messaggio chiave centrato
                if (p >= 0.40) {
                    calendarOverlay.classList.add("active");
                    
                    // Anima l'opacità globale dell'overlay da 0 a 1 (tra p=0.40 e p=0.70)
                    const overlayOpacity = Math.max(0, Math.min(1, (p - 0.40) / 0.30));
                    calendarOverlay.style.opacity = overlayOpacity;

                    // Anima la prima frase (se presente nel DOM)
                    if (statementPart1) {
                        const part1P = Math.max(0, Math.min(1, (p - 0.55) / 0.25));
                        statementPart1.style.opacity = part1P;
                        statementPart1.style.transform = `translateY(${15 * (1 - part1P)}px)`;
                    }

                    // Anima la frase principale (se presente nel DOM)
                    if (statementPart2) {
                        const part2P = Math.max(0, Math.min(1, (p - 0.6) / 0.35));
                        statementPart2.style.opacity = part2P;
                        statementPart2.style.transform = `translateY(${15 * (1 - part2P)}px)`;
                    }
                } else {
                    calendarOverlay.classList.remove("active");
                    calendarOverlay.style.opacity = 0;
                    if (statementPart1) {
                        statementPart1.style.opacity = 0;
                        statementPart1.style.transform = "translateY(15px)";
                    }
                    if (statementPart2) {
                        statementPart2.style.opacity = 0;
                        statementPart2.style.transform = "translateY(15px)";
                    }
                }
            },
            onLeaveBack: () => {
                // Ripristina stato iniziale quando si torna in alto
                secondaryTasks.forEach(task => {
                    task.style.opacity = 1;
                    task.style.filter = "none";
                });
                priorityTasks.forEach(task => {
                    task.style.transform = "scale(1)";
                    task.style.boxShadow = "none";
                    task.style.background = ""; // Ripristina stile CSS di default
                    task.style.borderColor = ""; // Ripristina stile CSS di default
                    task.style.borderLeftColor = ""; // Ripristina stile CSS di default
                    
                    const timeSlot = task.querySelector(".time-slot");
                    const eventType = task.querySelector(".event-type");
                    if (timeSlot) timeSlot.style.color = "";
                    if (eventType) eventType.style.color = "";
                });
                calendarOverlay.classList.remove("active");
                calendarOverlay.style.opacity = 0;
                if (statementPart1) {
                    statementPart1.style.opacity = 0;
                    statementPart1.style.transform = "translateY(15px)";
                }
                if (statementPart2) {
                    statementPart2.style.opacity = 0;
                    statementPart2.style.transform = "translateY(15px)";
                }
            }
        });
    });

    // Mobile: No pinning, normal scroll transition
    mmIllusion.add("(max-width: 1024px)", () => {
        ScrollTrigger.create({
            trigger: "#illusion",
            start: "top 30%",
            end: "bottom 30%",
            scrub: true,
            onUpdate: (self) => {
                const p = self.progress;
                const subP = Math.min(1, p / 0.6);

                secondaryTasks.forEach(task => {
                    task.style.opacity = 1 - (subP * 0.82);
                    task.style.filter = `blur(${subP * 3}px)`;
                });

                priorityTasks.forEach(task => {
                    task.style.transform = `scale(${1 + (subP * 0.04)})`;
                    task.style.background = `rgba(168, 85, 247, ${0.01 + (subP * 0.15)})`;
                    task.style.borderColor = `rgba(168, 85, 247, ${0.02 + (subP * 0.48)})`;
                    task.style.borderLeftColor = `rgba(168, 85, 247, ${subP})`;
                });
            },
            onLeaveBack: () => {
                secondaryTasks.forEach(task => {
                    task.style.opacity = 1;
                    task.style.filter = "none";
                });
                priorityTasks.forEach(task => {
                    task.style.transform = "scale(1)";
                    task.style.background = "";
                    task.style.borderColor = "";
                    task.style.borderLeftColor = "";
                });
            }
        });
    });

    // ==========================================
    // 4. CHAPTER 3 — THINKING NEL LUNGO TERMINE
    // ==========================================
    let mm = gsap.matchMedia();

    // Desktop: Scroll-pinned experience
    mm.add("(min-width: 1025px)", () => {
        // Elements references
        const leadersProgress = document.getElementById("leaders-progress");
        const leadersHandle = document.getElementById("leaders-handle");
        const milestones = {
            "present": document.querySelector(".milestone-present"),
            "3y": document.querySelector(".milestone-3y"),
            "7y": document.querySelector(".milestone-7y")
        };

        // Reset elements styles to starting values for GSAP control
        gsap.set("#leaders-progress", { width: "0%" });
        gsap.set("#leaders-handle", { left: "0%" });
        gsap.set(".leaders-intro-step", { opacity: 1, y: 0 });
        gsap.set(".leaders-timeline-container", { y: 0, scale: 1, opacity: 1 });
        gsap.set(".leaders-timeline-message.msg-3y", { opacity: 1, y: 0 });
        gsap.set(".leaders-timeline-message.msg-7y", { opacity: 0, y: 10 });
        gsap.set(".leaders-cards-container", { opacity: 0, y: 30 });
        gsap.set(".leaders-transition-question", { opacity: 0, scale: 0.95 });

        const leadersTl = gsap.timeline({
            scrollTrigger: {
                trigger: "#leaders",
                start: "top top",
                end: "+=3200", 
                pin: true,
                scrub: true,
                anticipatePin: 1,
                onUpdate: (self) => {
                    const widthPercent = parseFloat(leadersProgress.style.width) || 0;
                    
                    if (widthPercent >= 0) milestones["present"].classList.add("active");
                    else milestones["present"].classList.remove("active");

                    if (widthPercent >= 50.0) milestones["3y"].classList.add("active");
                    else milestones["3y"].classList.remove("active");

                    if (widthPercent >= 98.0) milestones["7y"].classList.add("active");
                    else milestones["7y"].classList.remove("active");
                }
            }
        });

        leadersTl
        // 1. Timeline draws to 3 Years (0% to 50%)
        .to(leadersProgress, { width: "50%", ease: "none", duration: 2 })
        .to(leadersHandle, { left: "50%", ease: "none", duration: 2 }, 0)
        
        // 2. Timeline draws to 7 Years (50% to 100%) and messages cross-fade
        .to(leadersProgress, { width: "100%", ease: "none", duration: 2 })
        .to(leadersHandle, { left: "100%", ease: "none", duration: 2 }, 2)
        .to(".leaders-timeline-message.msg-3y", { opacity: 0, y: -10, duration: 1.2 }, 2)
        .to(".leaders-timeline-message.msg-7y", { opacity: 1, y: 0, duration: 1.2 }, 2.8)

        // Hold on 7 Years state briefly
        .to({}, { duration: 0.5 })

        // 3. Intro fades out, timeline scales up and translates higher
        .to(".leaders-intro-step", { opacity: 0, y: -20, duration: 1 })
        .to(".leaders-timeline-container", { y: -130, scale: 1.02, duration: 1 }, "-=1")

        // 4. Leader references slide in
        .to(".leaders-cards-container", { opacity: 1, y: 0, pointerEvents: "auto", duration: 1.5 })

        // Hold on leader references
        .to({}, { duration: 0.8 })

        // 5. Everything fades out (using relative translation for continuous drift)
        .to(".leaders-cards-container", { opacity: 0, y: "-=30", duration: 1.2 })
        .to(".leaders-timeline-container", { opacity: 0, y: "-=30", duration: 1.2 }, "-=1.2")

        // 6. Transition Question fades in
        .to(".leaders-transition-question", { opacity: 1, scale: 1, pointerEvents: "auto", duration: 1.5 })

        // Final hold
        .to({}, { duration: 1 });
    });

    // Mobile: Simple scroll-driven reveals (no pinning)
    mm.add("(max-width: 1024px)", () => {
        const leadersProgress = document.getElementById("leaders-progress");
        const leadersHandle = document.getElementById("leaders-handle");
        const milestone3y = document.querySelector(".milestone-3y");
        const milestone7y = document.querySelector(".milestone-7y");
        const msg3y = document.querySelector(".leaders-timeline-message.msg-3y");
        const msg7y = document.querySelector(".leaders-timeline-message.msg-7y");

        // Set baseline values (reset layout styling triggers)
        gsap.set("#leaders-progress", { width: "0%" });
        gsap.set("#leaders-handle", { left: "0%" });
        gsap.set(".leaders-intro-step", { opacity: 1 });
        gsap.set(".leaders-timeline-container", { y: 0, scale: 1, opacity: 1 });
        gsap.set(".leaders-timeline-message.msg-3y", { opacity: 1, y: 0 });
        gsap.set(".leaders-timeline-message.msg-7y", { opacity: 0, y: 0 });
        gsap.set(".leaders-cards-container", { opacity: 1, y: 0 });
        gsap.set(".leaders-transition-question", { opacity: 1, scale: 1 });

        // Simple scrolltrigger to animate progress line on mobile
        ScrollTrigger.create({
            trigger: ".leaders-timeline-container",
            start: "top 80%",
            end: "bottom 30%",
            scrub: true,
            onUpdate: (self) => {
                const p = self.progress;
                gsap.set(leadersProgress, { width: `${p * 100}%` });
                gsap.set(leadersHandle, { left: `${p * 100}%` });

                if (p >= 0.5) milestone3y.classList.add("active");
                else milestone3y.classList.remove("active");

                if (p >= 0.98) milestone7y.classList.add("active");
                else milestone7y.classList.remove("active");

                // Crossfade messages on mobile
                if (p < 0.5) {
                    const normP = p / 0.5; // 0 to 1
                    gsap.set(msg3y, { opacity: 1 - normP });
                    gsap.set(msg7y, { opacity: 0 });
                } else {
                    const normP = (p - 0.5) / 0.5; // 0 to 1
                    gsap.set(msg3y, { opacity: 0 });
                    gsap.set(msg7y, { opacity: normP });
                }
            }
        });
    });

    // ==========================================
    // 5. CHAPTER 3 — BEYOND THE EISENHOWER MATRIX
    // ==========================================
    createMatrixFragments();

    function createMatrixFragments() {
        const container = document.getElementById("matrix-fragments");
        if (!container) return;
        container.innerHTML = ""; // reset
        const colors = ["rgba(96, 165, 250, 0.2)", "rgba(129, 140, 248, 0.2)", "rgba(34, 211, 238, 0.2)", "rgba(255,255,255,0.06)"];
        for (let i = 0; i < 24; i++) {
            const fragment = document.createElement("div");
            fragment.className = "matrix-fragment";
            const size = Math.random() * 20 + 8;
            fragment.style.width = `${size}px`;
            fragment.style.height = `${size}px`;
            fragment.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            fragment.style.left = `${Math.random() * 80 + 10}%`;
            fragment.style.top = `${Math.random() * 80 + 10}%`;
            fragment.style.transform = `rotate(${Math.random() * 360}deg)`;
            container.appendChild(fragment);
        }
    }

    let mmFw = gsap.matchMedia();

    // Desktop: Scroll-pinned experience
    mmFw.add("(min-width: 1025px)", () => {
        // --- CHAPTER 3 TIMELINE (eisenhower) ---
        const matrixProgress = gsap.timeline({
            scrollTrigger: {
                trigger: "#eisenhower",
                start: "top top",
                end: "+=3600",
                pin: true,
                scrub: 1.2,
                anticipatePin: 1
            }
        });

        // Setup matrix elements initial states
        gsap.set(".matrix-quadrant", { transform: "translate(0px, 0px)", opacity: 1, filter: "blur(0px)", scale: 1 });
        gsap.set(".matrix-overflow-indicators", { opacity: 0 });
        gsap.set(".overflow-indicator.time-axis", { width: "0%" });
        gsap.set(".overflow-indicator.resource-axis", { height: "0%" });
        gsap.set(".overflow-label", { opacity: 0 });
        gsap.set(".matrix-fragment", { opacity: 0, scale: 1 });
        gsap.set("#eisenhower .section-tag", { opacity: 1, y: 0, filter: "blur(0px)" });
        gsap.set("#eisenhower .section-heading", { opacity: 1, y: 0, filter: "blur(0px)" });

        matrixProgress
        // Hold intro message
        .to({}, { duration: 1 })
        
        // 1. LIMITATION 1: Quadrants separate (0% to 25%)
        .to(".limitation-msg.msg-intro", { opacity: 0, y: -10, duration: 0.5 })
        .to(".limitation-msg.msg-lim1", { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
        .to("#m-q1", { x: -30, y: -30, duration: 1.5 })
        .to("#m-q2", { x: 30, y: -30, duration: 1.5 }, "-=1.5")
        .to("#m-q3", { x: -30, y: 30, duration: 1.5 }, "-=1.5")
        .to("#m-q4", { x: 30, y: 30, duration: 1.5 }, "-=1.5")
        .to({}, { duration: 0.8 }) // pause

        // 2. LIMITATION 2: Axis lines overflow (25% to 50%)
        .to(".limitation-msg.msg-lim1", { opacity: 0, y: -10, duration: 0.5 })
        .to(".limitation-msg.msg-lim2", { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
        .to(".matrix-overflow-indicators", { opacity: 1, duration: 0.5 })
        .to(".overflow-indicator.time-axis", { width: "120%", duration: 1.5 })
        .to(".overflow-indicator.resource-axis", { height: "120%", duration: 1.5 }, "-=1.5")
        .to(".overflow-label", { opacity: 1, duration: 0.8 }, "-=0.5")
        .to({}, { duration: 0.8 }) // pause

        // 3. LIMITATION 3: Labels shake/unstable (50% to 75%)
        .to(".limitation-msg.msg-lim2", { opacity: 0, y: -10, duration: 0.5 })
        .to(".limitation-msg.msg-lim3", { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
        .to(".q-label", { x: () => (Math.random() - 0.5) * 15, y: () => (Math.random() - 0.5) * 15, duration: 0.3, repeat: 5, yoyo: true })
        .to(".q-sublabel", { x: () => (Math.random() - 0.5) * 10, y: () => (Math.random() - 0.5) * 10, duration: 0.3, repeat: 5, yoyo: true }, "-=1.5")
        .to(".q-badge", { x: () => (Math.random() - 0.5) * 20, y: () => (Math.random() - 0.5) * 20, duration: 0.3, repeat: 5, yoyo: true }, "-=1.5")
        .to(".q-label, .q-sublabel, .q-badge", { x: 5, y: -3, duration: 0.5 })
        .to({}, { duration: 0.8 }) // pause

        // 4. LIMITATION 4: Vertical stretch of Q1/Q2 (75% to 90%)
        .to(".limitation-msg.msg-lim3", { opacity: 0, y: -10, duration: 0.5 })
        .to(".limitation-msg.msg-lim4", { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
        .to("#m-q1, #m-q2", { scaleY: 1.3, y: -50, duration: 1.5 })
        .to("#m-q3, #m-q4", { y: 20, duration: 1.5 }, "-=1.5")
        .to({}, { duration: 0.8 }) // pause

        // 5. DISINTEGRATION: Matrix fragments fly apart (90% to 100%)
        .to(".limitation-msg.msg-lim4", { opacity: 0, y: -20, duration: 0.6 })
        .to("#eisenhower .section-tag", { opacity: 0, y: -30, filter: "blur(5px)", duration: 1.8 }, "-=0.6")
        .to("#eisenhower .section-heading", { opacity: 0, y: -45, filter: "blur(8px)", duration: 1.8 }, "-=1.8")
        .to("#m-q1", { x: -400, y: -400, rotate: -75, opacity: 0, filter: "blur(6px)", duration: 2 }, "-=1.8")
        .to("#m-q2", { x: 400, y: -400, rotate: 75, opacity: 0, filter: "blur(6px)", duration: 2 }, "-=2")
        .to("#m-q3", { x: -400, y: 400, rotate: -75, opacity: 0, filter: "blur(6px)", duration: 2 }, "-=2")
        .to("#m-q4", { x: 400, y: 400, rotate: 75, opacity: 0, filter: "blur(6px)", duration: 2 }, "-=2")
        .to(".matrix-overflow-indicators", { opacity: 0, scale: 0.8, duration: 1.5 }, "-=2")
        .to(".matrix-fragment", {
            x: () => (Math.random() - 0.5) * 800,
            y: () => (Math.random() - 0.5) * 800,
            rotate: () => (Math.random() - 0.5) * 1080,
            opacity: 1,
            scale: 0.1,
            duration: 2
        }, "-=2")
        .to({}, { duration: 0.5 });


    function setActivePriority(levelNum) {
        document.querySelectorAll(".priority-level").forEach(level => {
            const num = parseInt(level.getAttribute("data-level"));
            if (num === levelNum) {
                level.classList.add("active");
            } else {
                level.classList.remove("active");
            }
        });
    }

    function setActiveStrategy(strategyName) {
        document.querySelectorAll(".strategy-card").forEach(card => {
            if (card.getAttribute("data-strategy") === strategyName) {
                card.classList.add("active-strategy");
                card.classList.remove("dimmed-strategy");
            } else {
                card.classList.remove("active-strategy");
                card.classList.add("dimmed-strategy");
            }
        });
    }

    function resetStrategies() {
        document.querySelectorAll(".strategy-card").forEach(card => {
            card.classList.remove("active-strategy");
            card.classList.remove("dimmed-strategy");
        });
    }

        // --- CHAPTER 4 TIMELINE (framework) ---
        const frameworkTl = gsap.timeline({
            scrollTrigger: {
                trigger: "#framework",
                start: "top top",
                end: "+=5400",
                pin: true,
                scrub: 1.2,
                anticipatePin: 1
            }
        });

        // Setup framework elements starting values (priority levels initially hidden, containers reset)
        gsap.set(".priority-level", { opacity: 0, y: 15, scale: 0.97 });
        gsap.set(".framework-intro-text", { opacity: 1, y: 0 }); // Forza lo stato iniziale visibile dell'introduzione ai 5 punti
        gsap.set("#priority-scale-stack", { width: "100%", opacity: 1, scale: 1 });
        gsap.set("#strategies-container-wrapper", { width: "0%", opacity: 0, x: 30 });
        gsap.set("#strategy-intro-statement", { opacity: 0, y: 10 });
        gsap.set(".strategy-card", { className: "strategy-card glass-panel", flexGrow: 1, opacity: 1, scale: 1 });
        gsap.set("#fw-key-message", { opacity: 0, y: 30 });

        frameworkTl
        // 1. Layer 1 - Priority Scale Highlights (appear and highlight one by one)
        // Level 1: Show Stoppers
        .call(setActivePriority, [1])
        .to(".priority-level[data-level='1']", { opacity: 1, y: 0, scale: 1.12, duration: 1.5 })
        .to(".priority-level[data-level='1']", { scale: 1.0, opacity: 0.12, duration: 1.2 })
        
        // Level 2: Importanti e urgenti
        .call(setActivePriority, [2])
        .to(".priority-level[data-level='2']", { opacity: 1, y: 0, scale: 1.12, duration: 1.5 }, "-=0.3")
        .to(".priority-level[data-level='2']", { scale: 1.0, opacity: 0.12, duration: 1.2 })

        // Level 3: Importanti ma non urgenti
        .call(setActivePriority, [3])
        .to(".priority-level[data-level='3']", { opacity: 1, y: 0, scale: 1.12, duration: 1.5 }, "-=0.3")
        .to(".priority-level[data-level='3']", { scale: 1.0, opacity: 0.12, duration: 1.2 })

        // Level 4: Bassa priorità
        .call(setActivePriority, [4])
        .to(".priority-level[data-level='4']", { opacity: 1, y: 0, scale: 1.12, duration: 1.5 }, "-=0.3")
        .to(".priority-level[data-level='4']", { scale: 1.0, opacity: 0.12, duration: 1.2 })

        // Level 5: Rinviabili
        .call(setActivePriority, [5])
        .to(".priority-level[data-level='5']", { opacity: 1, y: 0, scale: 1.12, duration: 1.8 }, "-=0.3")
        
        // 2. Layer 2 - Immersive Transition: Collapse Priority Scale, Expand Strategies Panel
        .to("#priority-scale-stack", { width: "0%", opacity: 0, scale: 0.95, margin: 0, padding: 0, duration: 1.8 })
        .to(".framework-intro-text", { opacity: 0, y: -15, duration: 1.4 }, "-=1.8") // La scala di prioritizzazione sparisce insieme ai 5 punti
        .to("#strategies-container-wrapper", { width: "100%", opacity: 1, x: 0, duration: 1.8 }, "-=1.8")
        .to("#strategy-intro-statement", { opacity: 1, y: 0, duration: 1.2 }, "-=0.8")
        
        // Highlight Strategy 1: Eliminare
        .call(setActiveStrategy, ["elimina"])
        .to(".strategy-card[data-strategy='elimina']", { flexGrow: 12.0, opacity: 1, scale: 1, duration: 1.4 })
        .to(".strategy-card:not([data-strategy='elimina'])", { flexGrow: 0.35, opacity: 0.25, scale: 0.96, duration: 1.4 }, "-=1.4")
        .to({}, { duration: 1.5 }) // Buffer gap: Card 1 stays fully open while scrolling
        
        // Highlight Strategy 2: Automatizzare
        .call(setActiveStrategy, ["automatizza"])
        .to(".strategy-card[data-strategy='automatizza']", { flexGrow: 12.0, opacity: 1, scale: 1, duration: 1.4 })
        .to(".strategy-card:not([data-strategy='automatizza'])", { flexGrow: 0.35, opacity: 0.25, scale: 0.96, duration: 1.4 }, "-=1.4")
        .to({}, { duration: 1.5 }) // Buffer gap: Card 2 stays fully open while scrolling

        // Highlight Strategy 3: Ottimizzare
        .call(setActiveStrategy, ["ottimizza"])
        .to(".strategy-card[data-strategy='ottimizza']", { flexGrow: 12.0, opacity: 1, scale: 1, duration: 1.4 })
        .to(".strategy-card:not([data-strategy='ottimizza'])", { flexGrow: 0.35, opacity: 0.25, scale: 0.96, duration: 1.4 }, "-=1.4")
        .to({}, { duration: 1.5 }) // Buffer gap: Card 3 stays fully open while scrolling

        // Highlight Strategy 4: Delegare
        .call(setActiveStrategy, ["delega"])
        .to(".strategy-card[data-strategy='delega']", { flexGrow: 12.0, opacity: 1, scale: 1, duration: 1.4 })
        .to(".strategy-card:not([data-strategy='delega'])", { flexGrow: 0.35, opacity: 0.25, scale: 0.96, duration: 1.4 }, "-=1.4")
        .to({}, { duration: 1.5 }) // Buffer gap: Card 4 stays fully open while scrolling

        // Highlight Strategy 5: Elevare
        .call(setActiveStrategy, ["eleva"])
        .to(".strategy-card[data-strategy='eleva']", { flexGrow: 12.0, opacity: 1, scale: 1, duration: 1.6 })
        .to(".strategy-card:not([data-strategy='eleva'])", { flexGrow: 0.35, opacity: 0.25, scale: 0.96, duration: 1.6 }, "-=1.6")
        .to({}, { duration: 1.5 }) // Buffer gap: Card 5 stays fully open while scrolling

        // Dim panels for Key Message (fade out completely)
        .to("#strategies-container-wrapper, #framework .framework-header", { opacity: 0, filter: "blur(4px)", duration: 1.2 })
        .to("#fw-key-message", { opacity: 1, y: 0, duration: 1.8 }, "-=0.6")
        .to({}, { duration: 1.2 })

        // Fade key message (ends Chapter 4)
        .to("#fw-key-message", { opacity: 0, y: -20, duration: 1.2 })
        .to({}, { duration: 0.8 });
    });

    // Mobile: standard reveals
    mmFw.add("(max-width: 1024px)", () => {
        // Mobile Eisenhower
        gsap.set(".matrix-quadrant", { opacity: 1, transform: "none", filter: "none", scale: 1 });
        gsap.set(".matrix-overflow-indicators", { opacity: 0 });
        gsap.set(".matrix-fragment", { opacity: 0 });

        // Mobile Framework Setup
        gsap.set(".priority-level", { opacity: 1, scale: 1 });
        gsap.set("#priority-scale-stack", { width: "100%", opacity: 1, scale: 1 });
        gsap.set("#strategies-container-wrapper", { width: "100%", opacity: 1, x: 0 });
        gsap.set("#strategy-intro-statement", { opacity: 1, y: 0 });
        gsap.set(".framework-execution-strategies", { opacity: 1, x: 0 });
        gsap.set(".strategy-card", { className: "strategy-card glass-panel active-strategy" });
        gsap.set("#fw-key-message", { opacity: 1, y: 0 });

        // Mobile Emotional Setup
        gsap.set("#sphere-logic, #sphere-emotion", { x: 0, scale: 1, opacity: 1 });
        gsap.set(".spheres-connections-svg", { opacity: 1 });
        gsap.set(".connection-line, .connection-line-branch", { strokeDashoffset: 0 });
        gsap.set(".narrative-step", { opacity: 1, y: 0, position: "relative", pointerEvents: "auto" });

        // Interactive hover/clicks on mobile to show details
        const matrixQuads = document.querySelectorAll(".matrix-quadrant");
        const quadsMessages = [
            "Q1: Crisi e scadenze immediate. Hanno un impatto immediato se non gestite.",
            "Q2: Valore reale a lungo termine. Strategia e crescita strategica.",
            "Q3: Interruzioni e compiti apparenti. Spesso urgenti ma non rilevanti.",
            "Q4: Distrazioni e routine superflua. Andrebbero eliminate immediatamente."
        ];
        
        matrixQuads.forEach((q, idx) => {
            q.addEventListener("click", () => {
                const msgEl = document.querySelector(".limitation-msg.msg-intro");
                if (msgEl) {
                    msgEl.innerText = quadsMessages[idx];
                    gsap.fromTo(msgEl, { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.4 });
                }
            });
        });
    });

    // --- CHAPTER 5 - PRIORITIES ARE EMOTIONAL (emotional) ---
    const emotionalTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#emotional",
            start: "top top",
            end: "+=3800", // Ridotto da 4800 a 3800 per rendere la lettura più fluida e sensibile allo scroll
            pin: true,
            scrub: 1.0, // Ottimizzato per una reattività superiore
            anticipatePin: 1
        }
    });

    // Setup initial values for spheres, connection SVG paths, and narrative panel steps
    gsap.set("#sphere-logic", { x: 0, scale: 1.0, opacity: 0.20 }); // Le sfere partono fisse nelle loro posizioni, leggermente sfumate
    gsap.set("#sphere-emotion", { x: 0, scale: 1.0, opacity: 0.20 });
    gsap.set(".spheres-connections-svg", { opacity: 0 });
    gsap.set("#connection-beam, #connection-core", { scaleX: 0, transformOrigin: "center center", opacity: 0 }); // Il ponte parte spento e compresso
    gsap.set(".narrative-step", { opacity: 0, y: 20 });
    gsap.set(".emo-glow", { opacity: 0 }); // Sfondi sfumati disattivati inizialmente
    gsap.set("#emo-step-summary", { opacity: 0, y: 15 }); // Il blocco scientifico parte spento ed abbassato
    gsap.set("#emo-step-intro", { opacity: 1, y: 0 }); // L'intro (titolo + sottotitolo) parte visibile all'interno del parent

    emotionalTl
    // Step 1: Question
    .to("#emo-step-1", { opacity: 1, y: 0, duration: 1.5 })
    .to("#emo-step-1", { opacity: 0, y: -20, duration: 1.0 })

    // Step 2: Logic sphere active (si accende e pulsa, l'emozione rimane sfumata)
    .to("#sphere-logic", { opacity: 1, scale: 1.15, duration: 1.5 })
    .to("#emo-step-2", { opacity: 1, y: 0, duration: 1.5 }, "-=1.0")
    .to("#emo-step-2", { opacity: 0, y: -20, duration: 1.0 })
    .to("#sphere-logic", { opacity: 0.20, scale: 1.0, duration: 1.0 })

    // Step 3: Emotion sphere active (si accende e pulsa, la logica rimane sfumata)
    .to("#sphere-emotion", { opacity: 1, scale: 1.15, duration: 1.5 }, "-=0.5")
    .to("#emo-step-3", { opacity: 1, y: 0, duration: 1.5 }, "-=1.0")
    .to("#emo-step-3", { opacity: 0, y: -20, duration: 1.0 })
    .to("#sphere-emotion", { opacity: 0.20, scale: 1.0, duration: 1.0 })

    // Step 4: Logic + Emotion Integration (le sfere si attraggono magneticamente e si collegano)
    .to("#sphere-logic", { opacity: 1, scale: 1.12, x: 35, duration: 1.8 }) // Si muove verso destra (centro)
    .to("#sphere-emotion", { opacity: 1, scale: 1.12, x: -35, duration: 1.8 }, "-=1.8") // Si muove verso sinistra (centro)
    .to(".emo-glow", { opacity: 0.7, duration: 1.5 }, "-=1.8") // Si accende il bagliore cosmico retrostante
    .to(".spheres-connections-svg", { opacity: 1, duration: 0.5 }, "-=1.5")
    .to("#connection-beam", { opacity: 1, scaleX: 1, duration: 1.8, ease: "power2.out" }, "-=1.0") // Il raggio laser si espande
    .to("#connection-core", { opacity: 0.9, scaleX: 1, duration: 1.4, ease: "power2.out" }, "-=1.4") // L'anima bianca centrale
    .to("#emo-step-4", { opacity: 1, y: 0, duration: 1.5 }, "-=1.0")
    .to("#emo-step-4", { opacity: 0, y: -20, duration: 1.0 })

    // Step 5: Key Message / Summary (Rimangono collegate, vicine ed accese in modo stabile)
    .to("#emo-step-final", { opacity: 1, y: 0, duration: 1.8 }) // Comparsa della schermata finale (svela titolo + sottotitolo)
    .to("#emo-step-intro", { opacity: 0, y: -15, duration: 1.2 }) // Il titolo e il sottotitolo sfumano scivolando in alto
    .to("#emo-step-summary", { opacity: 1, y: 0, duration: 1.5 }, "-=1.0") // Il riepilogo scientifico compare dissolvendosi ed entra al loro posto
    .to("#emo-step-summary", { opacity: 0, y: -20, duration: 1.2 }) // Dissolvenza finale del testo scientifico prima del cambio scena

    // Step 6: Transition question (Dissolvenza fluida e sfocatura delle sfere, del ponte, dei bagliori e dell'intestazione)
    .to("#sphere-logic, #sphere-emotion, #spheres-connections-svg, #emotional .framework-header, .emo-glow", { opacity: 0, filter: "blur(10px)", duration: 1.5 })
    .to("#emo-step-transition", { opacity: 1, y: 0, duration: 1.8 }, "-=1.0")
    .to("#emo-step-transition", { opacity: 0, y: -20, duration: 1.2 })
    .to({}, { duration: 0.5 }); // Buffer gap di scorrimento



    // ==========================================
    // 9. CHAPTER 7 — THE ELLIOT STORY
    // ==========================================
    const mmElliot = gsap.matchMedia();

    mmElliot.add("(min-width: 1025px)", () => {
        const elliotTl = gsap.timeline({
            scrollTrigger: {
                trigger: "#elliot",
                start: "top top",
                end: "+=340%", // Ridotto da 420% a 340% per rendere lo scorrimento e la lettura più veloci
                pin: true,
                scrub: 1.0, // Ottimizzato per una maggiore reattività dello scroll
                anticipatePin: 1
            }
        });

        // Setup initial values
        gsap.set("#elliot-brain-glow", { fill: "#3B82F6", opacity: 0.6, filter: "blur(3px)", scale: 1.0, transformOrigin: "center center" });
        gsap.set("#elliot-outline", { stroke: "rgba(255, 255, 255, 0.2)", filter: "none" });
        gsap.set(".floating-element", { opacity: 0, scale: 0.8 });
        gsap.set("#elliot .narrative-step", { opacity: 0, y: 20 });
        gsap.set("#elliot-timeline-progress", { width: "0%" });
        
        // Timeline nav initial states
        gsap.set("#node-prima .node-dot", { backgroundColor: "#3B82F6", borderColor: "#3B82F6", boxShadow: "0 0 10px rgba(59, 130, 246, 0.8)" });
        gsap.set("#node-prima .node-label", { color: "var(--text-primary)" });
        gsap.set(["#node-intervento .node-dot", "#node-dopo .node-dot"], { backgroundColor: "var(--bg-dark-gray)", borderColor: "rgba(255,255,255,0.15)", boxShadow: "none" });
        gsap.set(["#node-intervento .node-label", "#node-dopo .node-label"], { color: "var(--text-muted)" });

        elliotTl
        // Step 1: Prima Phase (Elliot is successful, tags fade in)
        .to("#elliot-step-1", { opacity: 1, y: 0, duration: 1.5 })
        .to(".success-tag", { opacity: 1, scale: 1, stagger: 0.2, duration: 1.5 }, "-=1.0")
        .to("#elliot-step-1", { opacity: 0, y: -20, duration: 1.0 })

        // Step 2: Intervento (Surgery animation, timeline moves to 50%)
        .to(".success-tag", { opacity: 0, scale: 0.8, stagger: 0.1, duration: 1.2 })
        // Update timeline dots
        .to("#node-prima .node-dot", { backgroundColor: "var(--bg-dark-gray)", borderColor: "rgba(255,255,255,0.15)", boxShadow: "none", duration: 0.5 }, "-=1.2")
        .to("#node-prima .node-label", { color: "var(--text-muted)", duration: 0.5 }, "-=1.2")
        .to("#node-intervento .node-dot", { backgroundColor: "#3B82F6", borderColor: "#3B82F6", boxShadow: "0 0 10px rgba(59, 130, 246, 0.8)", duration: 0.5 }, "-=1.2")
        .to("#node-intervento .node-label", { color: "var(--text-primary)", duration: 0.5 }, "-=1.2")
        .to("#elliot-timeline-progress", { width: "50%", duration: 1.5 }, "-=1.2")
        // Laser scan trigger (flash outline bright red then fade to cold slate)
        .to("#elliot-outline", { stroke: "#EF4444", filter: "drop-shadow(0 0 20px #EF4444)", duration: 0.4 }) // Flash rosso di allarme chirurgico
        .to("#elliot-brain-glow", { fill: "#EF4444", scale: 1.8, opacity: 1, filter: "blur(6px)", duration: 0.4 }, "-=0.4") // Espansione rossa allarme del cervello
        // Transizione verso lo stato freddo disattivato (dopo l'intervento)
        .to("#elliot-outline", { stroke: "rgba(148, 163, 184, 0.15)", filter: "none", duration: 1.2 })
        .to("#elliot-brain-glow", { fill: "#64748B", scale: 1.0, opacity: 0.1, filter: "blur(5px)", duration: 1.2 }, "-=1.2")
        .to("#elliot-step-2", { opacity: 1, y: 0, duration: 1.5 }, "-=0.4")
        .to("#elliot-step-2", { opacity: 0, y: -20, duration: 1.0 })

        // Step 3: Dopo Phase (Everyday choices fade in, QI intact, decisions impossible, timeline moves to 100%)
        .to("#node-intervento .node-dot", { backgroundColor: "var(--bg-dark-gray)", borderColor: "rgba(255,255,255,0.15)", boxShadow: "none", duration: 0.5 }, "-=1.0")
        .to("#node-intervento .node-label", { color: "var(--text-muted)", duration: 0.5 }, "-=1.0")
        .to("#node-dopo .node-dot", { backgroundColor: "#A855F7", borderColor: "#A855F7", boxShadow: "0 0 10px rgba(168, 85, 247, 0.8)", duration: 0.5 }, "-=1.0")
        .to("#node-dopo .node-label", { color: "var(--text-primary)", duration: 0.5 }, "-=1.0")
        .to("#elliot-timeline-progress", { width: "100%", duration: 1.5 }, "-=1.0")
        .to(".choice-bubble", { opacity: 1, scale: 1, stagger: 0.2, duration: 1.5 }, "-=0.5")
        .to("#elliot-step-3", { opacity: 1, y: 0, duration: 1.5 }, "-=1.0")
        .to("#elliot-step-3", { opacity: 0, y: -20, duration: 1.0 })

        // Step 4: Damasio's Solution
        .to("#elliot-step-4", { opacity: 1, y: 0, duration: 1.5 })
        .to("#elliot-step-4", { opacity: 0, y: -20, duration: 1.0 })

        // Step 4b: Neutralized emotional responses quote
        .to("#elliot-step-5", { opacity: 1, y: 0, duration: 1.8 })
        .to("#elliot-step-5", { opacity: 0, y: -20, duration: 1.0 })

        // Step 5: Key Message / Summary (Silhouette, choices, and loading bar fade out together)
        .to(".choice-bubble, #elliot-silhouette, .elliot-timeline-nav", { opacity: 0, filter: "blur(10px)", duration: 1.5 })
        .to("#elliot-step-final", { opacity: 1, y: 0, duration: 2.0 }, "-=1.0")
        .to("#elliot-step-final", { opacity: 0, y: -20, duration: 1.2 })

        // Step 6: Transition statement (Only header fades out here, loading bar is already gone)
        .to("#elliot .framework-header", { opacity: 0, duration: 1.0 })
        .to("#elliot-step-transition", { opacity: 1, y: 0, duration: 2.0 }, "-=0.5")
        .to("#elliot-step-transition", { opacity: 0, y: -20, duration: 1.5 })
        .to({}, { duration: 0.5 }); // Buffer gap
    });

    // Mobile overrides for Elliot Chapter
    mmElliot.add("(max-width: 1024px)", () => {
        gsap.set(".floating-element", { opacity: 1, scale: 1, filter: "none" });
        gsap.set("#elliot-brain-glow", { fill: "#3B82F6", opacity: 0.6, filter: "blur(3px)" });
        gsap.set("#elliot-outline", { stroke: "rgba(255, 255, 255, 0.2)", filter: "none" });
        gsap.set("#elliot .narrative-step", { opacity: 1, y: 0, position: "relative" });
        gsap.set(".elliot-timeline-nav", { display: "none" });
    });

    // ==========================================
    // 10. FINAL CHAPTER — THE MESSAGE
    // ==========================================
    const finalStatement = document.getElementById("final-statement");
    const finalActions = document.querySelector(".final-contemplation-area");
    const btnRestart = document.getElementById("btn-restart-documentary");
    const btnPrint = document.getElementById("btn-print-cheatsheet");

    // Rivelazione del messaggio finale allo scroll
    gsap.timeline({
        scrollTrigger: {
            trigger: "#final-message",
            start: "top 60%",
            end: "bottom 80%",
            scrub: true
        }
    })
    .to(finalStatement, {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: "power2.out"
    })
    .to(finalActions, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.3");

    // Azione ricomincia
    btnRestart.addEventListener("click", () => {
        lenis.scrollTo("#hero", {
            duration: 2.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });
    });

    // Stampa del cheatsheet del framework delle priorità
    btnPrint.addEventListener("click", () => {
        window.print();
    });

    // Configurazione specifica di inizio e fine per ciascuna sezione per garantire un tracciamento millimetrico
    const triggerConfigs = {
        "hero": { start: "top top", end: "bottom 30%" },
        "illusion": { start: "top top", end: "bottom top" },
        "leaders": { start: "top top", end: "bottom top" },
        "eisenhower": { start: "top top", end: "bottom top" },
        "framework": { start: "top top", end: "bottom top" },
        "emotional": { start: "top top", end: "bottom top" },
        "elliot": { start: "top top", end: "bottom top" },
        "final-message": { start: "top 60%", end: "bottom bottom" }
    };

    // Array ordinato delle sezioni per calcolare la barra di progresso segmento per segmento
    const sectionIds = ["hero", "illusion", "leaders", "eisenhower", "framework", "emotional", "elliot", "final-message"];
    let cachedDotPercents = [];

    // Calcola e memorizza le percentuali verticali fisiche del centro di ogni pallino nav
    function cacheDotPercents() {
        cachedDotPercents = [];
        const dots = document.querySelectorAll(".nav-dot");
        const track = document.querySelector(".nav-progress-track");
        if (!dots || !track) return;
        
        const trackRect = track.getBoundingClientRect();
        if (trackRect.height === 0) return;
        
        dots.forEach((dot, index) => {
            const dotRect = dot.getBoundingClientRect();
            const centerY = (dotRect.top + dotRect.height / 2) - trackRect.top;
            const percent = (centerY / trackRect.height) * 100;
            cachedDotPercents.push(percent);
        });
    }

    // Elenco delle sezioni che rimangono bloccate sullo schermo (pin: true)
    // in cui la barra di scorrimento laterale deve bloccarsi ed evidenziare il pallino corrente.
    const pinnedSections = ["illusion", "leaders", "eisenhower", "framework", "emotional", "elliot"];

    // Aggiorna l'altezza della barra di progresso della sidebar in modo non lineare.
    // Durante le animazioni dei capitoli bloccati (pinned), la barra si congela esattamente
    // sul pallino corrispondente. Cresce invece in modo fluido quando la pagina scorre
    // effettivamente verso il basso per spostarsi da un capitolo al successivo.
    function updateProgressBar() {
        const scrollY = window.scrollY;
        if (cachedDotPercents.length === 0) {
            cacheDotPercents();
        }

        const allTriggers = ScrollTrigger.getAll();
        
        // Mappa le sezioni ai loro effettivi scroll trigger di GSAP.
        // Poiché per ogni sezione vengono creati più trigger (es. lo sfocamento colore dello sfondo),
        // selezioniamo il trigger con la durata di scorrimento massima (end più grande) per assicurarci 
        // di agganciarci al trigger principale che gestisce il blocco (pin) o l'animazione della sezione.
        const ranges = sectionIds.map((id, index) => {
            const triggers = allTriggers.filter(t => t.trigger && t.trigger.id === id);
            let trigger = null;
            if (triggers.length > 0) {
                trigger = triggers.reduce((max, t) => t.end > max.end ? t : max, triggers[0]);
            }
            return {
                id: id,
                index: index,
                start: trigger ? trigger.start : 0,
                end: trigger ? trigger.end : 0,
                pins: pinnedSections.includes(id),
                percent: cachedDotPercents[index] || (index * (100 / (sectionIds.length - 1)))
            };
        });

        // 1. Controlla prima se lo scorrimento si trova all'interno di una sezione bloccata (pinned).
        // Se sì, blocca/congela la barra di scorrimento laterale esattamente sulla percentuale di quel pallino.
        const activePinnedRange = ranges.find(r => r.pins && scrollY >= r.start && scrollY <= r.end);
        
        if (activePinnedRange) {
            progressTrack.style.height = `${activePinnedRange.percent}%`;
            return;
        }

        // 2. Se non siamo in una fase bloccata, significa che stiamo scorrendo attivamente per cambiare capitolo.
        // Interpola la barra di scorrimento tra il pallino corrente e quello successivo.
        let activeRangeIndex = 0;
        for (let i = 0; i < ranges.length; i++) {
            if (scrollY >= ranges[i].start) {
                activeRangeIndex = i;
            }
        }

        const currentRange = ranges[activeRangeIndex];
        const nextRange = ranges[activeRangeIndex + 1];

        let progressPercent = currentRange.percent;

        if (nextRange) {
            // La transizione di scorrimento inizia dalla fine del pin del capitolo corrente (se pinned)
            // o dal suo inizio (se non pinned), e si conclude all'inizio del capitolo successivo.
            const transitionStart = currentRange.pins ? currentRange.end : currentRange.start;
            const transitionEnd = nextRange.start;
            
            if (transitionEnd > transitionStart) {
                const ratio = Math.max(0, Math.min(1, (scrollY - transitionStart) / (transitionEnd - transitionStart)));
                progressPercent = currentRange.percent + ratio * (nextRange.percent - currentRange.percent);
            }
        } else {
            // Ultimo capitolo (final-message): si muove dalla fine del capitolo precedente (o suo inizio) fino al fondo della pagina
            const transitionStart = currentRange.pins ? currentRange.end : currentRange.start;
            const transitionEnd = document.documentElement.scrollHeight - window.innerHeight;
            if (transitionEnd > transitionStart) {
                const ratio = Math.max(0, Math.min(1, (scrollY - transitionStart) / (transitionEnd - transitionStart)));
                progressPercent = currentRange.percent + ratio * (100 - currentRange.percent);
            }
        }

        progressTrack.style.height = `${progressPercent}%`;
    }

    // ScrollTrigger per tracciamento attivo delle sezioni nella sidebar nav.
    sections.forEach(sec => {
        const id = sec.getAttribute("id");
        const navItem = document.querySelector(`.nav-item[data-target="${id}"]`);
        if (!navItem) return;

        const config = triggerConfigs[id] || { start: "top 50%", end: "bottom 50%" };

        ScrollTrigger.create({
            trigger: sec,
            start: config.start,
            end: config.end,
            onEnter: () => {
                navItems.forEach(item => item.classList.remove("active"));
                navItem.classList.add("active");
            },
            onEnterBack: () => {
                navItems.forEach(item => item.classList.remove("active"));
                navItem.classList.add("active");
            }
        });
    });

    // Registra gli eventi per mantenere sincronizzata la barra di progresso
    window.addEventListener("scroll", updateProgressBar);
    window.addEventListener("resize", () => {
        cacheDotPercents();
        updateProgressBar();
    });

    // Sincronizza anche quando ScrollTrigger esegue un refresh dei calcoli
    ScrollTrigger.addEventListener("refresh", () => {
        cacheDotPercents();
        updateProgressBar();
    });

    // Sincronizza lo sfondo con lo scorrimento dei capitoli in modo continuo (scrub delle proprietà di colore).
    // Creato alla fine del file per assicurarsi che tutti i pin e le distanze extra dei capitoli
    // siano già stati registrati nel DOM da GSAP, garantendo un calcolo perfetto degli offset dei colori.
    allSections.forEach((sec, idx) => {
        if (idx === allSections.length - 1) return;
        
        const nextTheme = sectionBgThemes[idx + 1];
        
        gsap.timeline({
            scrollTrigger: {
                trigger: sec,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        })
        .to(blob1, { backgroundColor: nextTheme.b1, ease: "none" })
        .to(blob2, { backgroundColor: nextTheme.b2, ease: "none" }, 0)
        .to(blob3, { backgroundColor: nextTheme.b3, ease: "none" }, 0)
        .to(blob4, { backgroundColor: nextTheme.b4, ease: "none" }, 0);
    });

    // Forza il ricalcolo degli offset di ScrollTrigger tenendo conto di tutti i pin spacers
    ScrollTrigger.refresh();
});
