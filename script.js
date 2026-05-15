document.addEventListener('DOMContentLoaded', () => {
    
    // --- Audio & Start Logic ---
    const startBtn = document.getElementById('start-btn');
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bgMusic');

    startBtn.addEventListener('click', () => {
        // Start from 1 min 30 sec (90 seconds)
        bgMusic.currentTime = 90;

        // Attempt to play music
        bgMusic.play().catch(error => {
            console.log("Audio playback failed.", error);
        });

        // Hide welcome screen with a fade out
        welcomeScreen.style.opacity = '0';
        
        setTimeout(() => {
            welcomeScreen.style.visibility = 'hidden';
            welcomeScreen.style.display = 'none';
            
            // Show main content and allow scrolling
            mainContent.classList.remove('hidden');
            document.body.classList.remove('locked-scroll');
            
            // Trigger animations for elements currently in view
            observeElements();
        }, 1000); // Wait for the fade transition to finish
    });

    // --- Scroll Animations Logic ---
    function observeElements() {
        // Elements to animate on scroll
        const fadeElements = document.querySelectorAll('.fade-in-element');
        const slideElements = document.querySelectorAll('.slide-up-element');

        const observerOptions = {
            root: null, // viewport
            rootMargin: '0px',
            threshold: 0.15 // trigger when 15% of element is visible
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => observer.observe(el));
        slideElements.forEach(el => observer.observe(el));
    }
});
