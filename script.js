document.addEventListener('DOMContentLoaded', () => {
    
    // --- Typing Animation for Subheading ---
    const phrases = [
        "Data Analyst & AI Enthusiast.",
        "Developer of Innovative ML Solutions.",
        "Final Year CSE Student at GNA University."
    ];
    const typingElement = document.getElementById('animated-subheading');
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        let displayText = currentPhrase.substring(0, charIndex);

        typingElement.textContent = displayText;
        typingElement.classList.add('typing-cursor'); // Add blinking cursor

        if (!isDeleting && charIndex < currentPhrase.length) {
            // Typing forward
            charIndex++;
            setTimeout(type, 100);
        } else if (isDeleting && charIndex > 0) {
            // Deleting
            charIndex--;
            setTimeout(type, 50);
        } else if (!isDeleting && charIndex === currentPhrase.length) {
            // Pause at end of phrase
            typingElement.classList.remove('typing-cursor');
            isDeleting = true;
            setTimeout(type, 1500); // Pause for 1.5s
        } else if (isDeleting && charIndex === 0) {
            // Start next phrase
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingElement.classList.add('typing-cursor');
            setTimeout(type, 500); // Pause before starting new phrase
        }
    }
    
    // Start the typing effect
    type();
    
    // --- Observer for Scroll Animations ---

    // Function to handle the intersection
    const handleIntersection = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                if (element.classList.contains('profile-text-fadein')) {
                    // Profile text: simple fade-in
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                } else if (element.classList.contains('timeline-card')) {
                    // Timeline cards: fade-in and slide
                    if (element.parentElement.classList.contains('left-aligned')) {
                         element.style.transform = 'translateX(0) scale(1)';
                    } else {
                         element.style.transform = 'translateX(0) scale(1)';
                    }
                    element.style.opacity = '1';
                }
                
                // Stop observing once animation is triggered
                observer.unobserve(element);
            }
        });
    };

    // Set up the Intersection Observer
    const observer = new IntersectionObserver(handleIntersection, {
        root: null,
        threshold: 0.1, // Trigger when 10% of element is visible
    });

    // Target elements for observation
    document.querySelectorAll('.profile-text-fadein').forEach(el => observer.observe(el));
    document.querySelectorAll('.timeline-card').forEach(el => observer.observe(el));

    // --- Smooth Scrolling for CTA ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});