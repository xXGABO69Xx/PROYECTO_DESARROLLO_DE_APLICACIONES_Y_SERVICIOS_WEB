// Efecto parallax suave para el texto
        document.addEventListener('mousemove', (e) => {
            const heroText = document.querySelector('.hero-text');
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            heroText.style.transform = `translate(${x}px, ${y}px)`;
        });

        // Hover en la card para mostrar link
        const card = document.querySelector('.card');
        const linkOverlay = document.querySelector('.link-overlay');

        card.addEventListener('mouseenter', () => {
            linkOverlay.style.display = 'block';
        });

        card.addEventListener('mouseleave', () => {
            linkOverlay.style.display = 'none';
        });

        // Navigation activa
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            });
        });

        // Click en la card
        card.addEventListener('click', () => {
            alert('Navegando al proyecto...');
        });