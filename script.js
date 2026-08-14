document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Fade-up Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it's a counter, trigger the animation
                if (entry.target.classList.contains('stat-item')) {
                    const counter = entry.target.querySelector('.counter');
                    if (counter && !counter.classList.contains('counted')) {
                        animateCounter(counter);
                        counter.classList.add('counted');
                    }
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => {
        observer.observe(el);
    });

    // Counter Animation function
    function animateCounter(counter) {
        const target = +counter.getAttribute('data-target');
        const suffix = counter.getAttribute('data-suffix') || '';
        const duration = 2000; // ms
        const start = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // easeOutExpo
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            
            const current = Math.floor(easeProgress * target);
            
            // Format number with commas
            const formatted = current.toLocaleString();
            
            // Add K if it's large (simplified)
            let display = formatted;
            if (target >= 50000 && progress === 1) {
                display = '50K+';
            } else if (target >= 1200 && progress === 1) {
                display = '1,200+';
            } else if (target === 99.9 && progress === 1) {
                display = '99.9';
            } else if (target === 99.9) {
                display = (easeProgress * target).toFixed(1);
            }
            
            counter.innerText = display + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        btn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });
            
            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // Live Feed Simulation
    const feedEvents = [
        { text: 'Session #4821 started', type: 'info' },
        { text: 'Member successfully added', type: 'success' },
        { text: 'Growth target updated', type: 'info' },
        { text: '+24 members generated', type: 'highlight' },
        { text: 'Session performance: +18.7%', type: 'highlight' },
        { text: 'Session #4822 initiated', type: 'info' },
        { text: 'Targeting expanded to 3 new regions', type: 'info' },
        { text: 'Member successfully added', type: 'success' },
        { text: 'Connection stable', type: 'success' }
    ];

    const feedContainer = document.getElementById('live-feed');
    let eventIndex = 0;

    function addFeedEvent() {
        if (!feedContainer) return;
        
        const event = feedEvents[eventIndex];
        const el = document.createElement('div');
        el.className = `terminal-line ${event.type}`;
        
        const time = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        el.innerHTML = `[${time}] > ${event.text}`;
        
        feedContainer.appendChild(el);
        
        // Keep only last 8 events
        if (feedContainer.children.length > 8) {
            feedContainer.removeChild(feedContainer.firstChild);
        }
        
        // Auto scroll
        feedContainer.scrollTop = feedContainer.scrollHeight;
        
        eventIndex = (eventIndex + 1) % feedEvents.length;
        
        // Random timeout between 800ms and 3000ms
        const nextTime = Math.floor(Math.random() * 2200) + 800;
        setTimeout(addFeedEvent, nextTime);
    }
    
    // Initial feed items
    for(let i = 0; i < 4; i++) {
        setTimeout(addFeedEvent, i * 200);
    }
});
