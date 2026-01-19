// JavaScript para funcionalidades do site NABRAZA CHURRASCOS

// Menu responsivo para mobile
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    // Alternar menu mobile
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Alterar ícone do botão
        const icon = this.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Fechar menu ao clicar em um link (para mobile)
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });
    
    // Suavizar rolagem para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Animação de entrada para elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const elementsToAnimate = document.querySelectorAll('.service-card, .about-content, .social-media, .contact-cta');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
    
    // Atualizar ano no rodapé
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }
    
    // Formatar números de telefone nos links (exemplo)
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        // Aqui você pode adicionar lógica para formatar números
        // Por exemplo, adicionar o código do país se não tiver
        const currentHref = link.getAttribute('href');
        if (!currentHref.includes('+55')) {
            // Substituir por um número real quando disponível
            link.setAttribute('href', 'tel:+5511999999999');
        }
    });
    
    // Feedback visual para botões de contato
    const contactButtons = document.querySelectorAll('.cta-btn, .social-link, .whatsapp-btn');
    contactButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Adicionar efeito visual de clique
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Registro de clique para analytics (exemplo)
            console.log(`Botão ${this.textContent.trim()} clicado`);
        });
    });
});