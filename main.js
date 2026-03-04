
lucide.createIcons();


document.addEventListener('DOMContentLoaded', () => {
    

    document.getElementById('year').textContent = new Date().getFullYear();


    gsap.registerPlugin(ScrollTrigger);


    gsap.from('.hero-content', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2
    });


    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out"
        });
    });


    const navbar = document.getElementById('navbar');
    const navTexts = document.querySelectorAll('.nav-text');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.remove('bg-white/10', 'border-white/20');
            navbar.classList.add('bg-white/90', 'border-gray-200', 'shadow-sm');
            navTexts.forEach(t => {
                t.classList.remove('text-white', 'drop-shadow-sm');
                t.classList.add('text-brand-dark');
            });
        } else {
            navbar.classList.add('bg-white/10', 'border-white/20');
            navbar.classList.remove('bg-white/90', 'border-gray-200', 'shadow-sm');
            navTexts.forEach(t => {
                t.classList.add('text-white', 'drop-shadow-sm');
                t.classList.remove('text-brand-dark');
            });
        }
    });


    const sliderInput = document.getElementById('sliderInput');
    const sliderImage = document.getElementById('sliderImage');
    const sliderLine = document.getElementById('sliderLine');

    if (sliderInput && sliderImage && sliderLine) {
        sliderInput.addEventListener('input', (e) => {
            const val = e.target.value;
            sliderImage.style.clipPath = `polygon(0 0, ${val}% 0, ${val}% 100%, 0 100%)`;
            sliderLine.style.left = `${val}%`;
        });
    }


    const mobileCta = document.getElementById('mobileCta');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (window.innerWidth < 768) {
            if (window.scrollY > 300) {
                if (window.scrollY < lastScrollY) {

                    mobileCta.classList.remove('translate-y-full');
                } else {

                    mobileCta.classList.add('translate-y-full');
                }
            } else {
                mobileCta.classList.add('translate-y-full');
            }
        }
        lastScrollY = window.scrollY;
    });

});
