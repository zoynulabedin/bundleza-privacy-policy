// ===========================
// Smooth Scroll & Navigation
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update active state in sidebar
                updateActiveSidebarLink(targetId);
            }
        });
    });
    
    // ===========================
    // Scroll Progress Bar
    // ===========================
    const scrollProgress = document.querySelector('.scroll-progress');
    
    function updateScrollProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.pageYOffset;
        const progress = (scrolled / documentHeight) * 100;
        
        scrollProgress.style.transform = `scaleX(${progress / 100})`;
    }
    
    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress();
    
    // ===========================
    // Active Sidebar Link on Scroll
    // ===========================
    const sections = document.querySelectorAll('.section[id]');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    
    function updateActiveSidebarLink(targetId) {
        sidebarLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });
    }
    
    function highlightActiveSection() {
        const scrollPosition = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = '#' + section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                updateActiveSidebarLink(sectionId);
            }
        });
    }
    
    window.addEventListener('scroll', highlightActiveSection);
    highlightActiveSection();
    
    // ===========================
    // Intersection Observer for Animations
    // ===========================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // ===========================
    // Animate Feature Cards on Scroll
    // ===========================
    const featureCards = document.querySelectorAll('.feature-card, .permission-card, .storage-card, .right-card');
    
    const cardObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }, index * 100);
            }
        });
    }, observerOptions);
    
    featureCards.forEach(card => {
        cardObserver.observe(card);
    });
    
    // ===========================
    // Header Shadow on Scroll
    // ===========================
    const header = document.querySelector('.header');
    
    function updateHeaderShadow() {
        if (window.pageYOffset > 20) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
        } else {
            header.style.boxShadow = 'none';
        }
    }
    
    window.addEventListener('scroll', updateHeaderShadow);
    updateHeaderShadow();
    
    // ===========================
    // Animate Numbers (if any counters are added)
    // ===========================
    function animateNumber(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }
    
    // ===========================
    // Copy Email on Click
    // ===========================
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const email = this.getAttribute('href').replace('mailto:', '');
            
            // Create temporary input to copy email
            const tempInput = document.createElement('input');
            tempInput.value = email;
            document.body.appendChild(tempInput);
            tempInput.select();
            
            try {
                document.execCommand('copy');
                showCopyNotification(this);
            } catch (err) {
                console.error('Failed to copy email:', err);
            }
            
            document.body.removeChild(tempInput);
        });
    });
    
    function showCopyNotification(element) {
        const notification = document.createElement('div');
        notification.textContent = 'Email copied!';
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: linear-gradient(135deg, #5CB85C 0%, #3DBABA 100%);
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 600;
            box-shadow: 0 10px 30px -5px rgba(92, 184, 92, 0.3);
            z-index: 10000;
            animation: slideInUp 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutDown 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2000);
    }
    
    // ===========================
    // Add Hover Effects to Icons
    // ===========================
    const sectionIcons = document.querySelectorAll('.section-icon');
    
    sectionIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'rotate(10deg) scale(1.1)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'rotate(0deg) scale(1)';
        });
    });
    
    // ===========================
    // Lazy Load Background Orbs
    // ===========================
    const orbs = document.querySelectorAll('.gradient-orb');
    
    orbs.forEach((orb, index) => {
        setTimeout(() => {
            orb.style.opacity = '0.3';
        }, index * 200);
    });
    
    // ===========================
    // Print Functionality
    // ===========================
    function addPrintButton() {
        const printButton = document.createElement('button');
        printButton.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/>
                <rect x="6" y="14" width="12" height="8"/>
            </svg>
            Print Policy
        `;
        printButton.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px 24px;
            background: linear-gradient(135deg, #5CB85C 0%, #3DBABA 100%);
            color: white;
            border: none;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 10px 30px -5px rgba(92, 184, 92, 0.3);
            z-index: 1000;
            transition: all 0.3s ease;
        `;
        
        printButton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 15px 40px -5px rgba(92, 184, 92, 0.4)';
        });
        
        printButton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px -5px rgba(92, 184, 92, 0.3)';
        });
        
        printButton.addEventListener('click', function() {
            window.print();
        });
        
        document.body.appendChild(printButton);
    }
    
    addPrintButton();
    
    // ===========================
    // Back to Top Button
    // ===========================
    function addBackToTopButton() {
        const backToTopButton = document.createElement('button');
        backToTopButton.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
        `;
        backToTopButton.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: white;
            color: #5CB85C;
            border: 2px solid #5CB85C;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        `;
        
        backToTopButton.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(135deg, #5CB85C 0%, #3DBABA 100%)';
            this.style.color = 'white';
            this.style.transform = 'translateY(-3px)';
        });
        
        backToTopButton.addEventListener('mouseleave', function() {
            this.style.background = 'white';
            this.style.color = '#5CB85C';
            this.style.transform = 'translateY(0)';
        });
        
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.style.opacity = '1';
                backToTopButton.style.visibility = 'visible';
            } else {
                backToTopButton.style.opacity = '0';
                backToTopButton.style.visibility = 'hidden';
            }
        });
        
        document.body.appendChild(backToTopButton);
    }
    
    addBackToTopButton();
    
    // ===========================
    // Add CSS Animations
    // ===========================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from {
                transform: translateY(20px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutDown {
            from {
                transform: translateY(0);
                opacity: 1;
            }
            to {
                transform: translateY(20px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // ===========================
    // Console Welcome Message
    // ===========================
    console.log('%c🎁 Bundleza Privacy Policy', 'color: #5CB85C; font-size: 20px; font-weight: bold;');
    console.log('%cBuilt with ❤️ for Shopify merchants', 'color: #3DBABA; font-size: 14px;');
    console.log('%cLast Updated: December 7, 2025', 'color: #6B7280; font-size: 12px;');
});
