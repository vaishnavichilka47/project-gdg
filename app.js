// Global App Interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add interaction to navigation links
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Subtle parallax on background gradient
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        const gradient = document.querySelector('.bg-gradient');
        if (gradient) {
            gradient.style.background = `
                radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(16, 185, 129, 0.08) 0%, transparent 50%),
                radial-gradient(circle at ${100 - (x * 100)}% ${100 - (y * 100)}%, rgba(99, 102, 241, 0.08) 0%, transparent 50%)
            `;
        }
    });
});
