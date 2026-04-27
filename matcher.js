// Mock Matcher Logic
document.addEventListener('DOMContentLoaded', () => {
    const dispatchBtns = document.querySelectorAll('.match-card .btn-primary');
    
    dispatchBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.match-card');
            const volunteerName = card.querySelector('div div').textContent;
            
            e.target.textContent = "Dispatched ✈️";
            e.target.style.background = "var(--accent)";
            e.target.disabled = true;
            
            // Add a visual notification (simple)
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                bottom: 2rem;
                right: 2rem;
                background: var(--primary);
                color: white;
                padding: 1rem 2rem;
                border-radius: 1rem;
                box-shadow: 0 10px 30px var(--primary-glow);
                animation: fadeIn 0.4s ease forwards;
                z-index: 1000;
            `;
            notification.textContent = `Volunteer ${volunteerName} has been assigned!`;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.opacity = '0';
                setTimeout(() => notification.remove(), 500);
            }, 3000);
        });
    });
});
