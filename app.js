document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. HEADER SCROLL EFFECT
       ========================================================================== */
    const header = document.querySelector('.header');
    
    function checkHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', checkHeaderScroll);
    checkHeaderScroll(); // Run once in case page starts scrolled

    /* ==========================================================================
       2. MOBILE MENU (HAMBURGER)
       ========================================================================== */
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('open');
            navLinks.classList.toggle('open');
        });

        // Close menu when a link is clicked
        links.forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('open');
                navLinks.classList.remove('open');
            });
        });
    }



    /* ==========================================================================
       4. LOGO MEANING CARDS INTERACTION
       ========================================================================== */
    const meaningCards = document.querySelectorAll('.meaning-card');
    const logoDisplayBox = document.querySelector('.logo-display-box');

    meaningCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Remove active from others
            meaningCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            // Trigger temporary visual highlight on the logo display box
            if (logoDisplayBox) {
                logoDisplayBox.classList.add('highlight');
            }
        });

        card.addEventListener('mouseleave', () => {
            if (logoDisplayBox) {
                logoDisplayBox.classList.remove('highlight');
            }
        });
    });

    /* ==========================================================================
       5. SOLUTIONS / SERVICES TABS
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);

            if (!targetPane) return;

            // Remove active class from all buttons and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked button and target pane
            btn.classList.add('active');
            targetPane.classList.add('active');
        });
    });

    /* ==========================================================================
       6. SCROLL REVEAL ANIMATIONS (Intersection Observer)
       ========================================================================== */
    const reveals = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once revealed
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15, // Trigger when 15% of the element is visible
            rootMargin: '0px 0px -50px 0px' // Adjust trigger zone slightly upwards
        });

        reveals.forEach(reveal => {
            revealObserver.observe(reveal);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        const revealOnScroll = () => {
            reveals.forEach(reveal => {
                const elementTop = reveal.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (elementTop < windowHeight - 100) {
                    reveal.classList.add('active');
                }
            });
        };
        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll();
    }



    /* ==========================================================================
       8. CONTACT FORM VALIDATION & SUBMISSION
       ========================================================================== */
    const contactForm = document.querySelector('[name="form_contato"]');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const nameInput = contactForm.querySelector('[name="form_nome"]');
            const emailInput = contactForm.querySelector('[name="form_email"]');
            const phoneInput = contactForm.querySelector('[name="form_telefone"]');
            const specialistSelect = contactForm.querySelector('[name="form_especialista"]');
            const msgTextarea = contactForm.querySelector('[name="form_msg"]');

            // Reset validation errors
            contactForm.querySelectorAll('.form-feedback').forEach(f => f.remove());
            contactForm.querySelectorAll('.is-invalid').forEach(i => i.classList.remove('is-invalid'));

            // Helper to show error
            const showError = (input, message) => {
                isValid = false;
                input.classList.add('is-invalid');
                const feedback = document.createElement('div');
                feedback.className = 'form-feedback';
                feedback.innerText = message;
                input.parentNode.appendChild(feedback);
            };

            // Validate Name
            if (nameInput.value.trim() === '') {
                showError(nameInput, 'Por favor, digite seu nome.');
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Por favor, digite um e-mail válido.');
            }

            // Validate Phone
            if (phoneInput.value.trim() === '') {
                showError(phoneInput, 'Por favor, digite seu telefone.');
            }

            // Validate Specialist
            if (specialistSelect.value === '') {
                showError(specialistSelect, 'Por favor, escolha um especialista.');
            }

            // Validate Message
            if (msgTextarea.value.trim() === '') {
                showError(msgTextarea, 'Por favor, escreva sua mensagem.');
            }

            if (isValid) {
                // Show beautiful browser native confirmation dialog (mock submission)
                alert(`Olá ${nameInput.value.trim()}!\n\nSua mensagem foi enviada com sucesso para o especialista selecionado.\nEntraremos em contato com você o mais breve possível.`);
                contactForm.reset();
            }
        });

        // Auto-format phone input while typing: (XX) XXXXX-XXXX
        const phoneInput = contactForm.querySelector('[name="form_telefone"]');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
                e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
            });
        }
    }
});
