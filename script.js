document.getElementById('cta-btn').addEventListener('click', () => {
    alert('Welcome! You have entered the glass UI experience.');
});

// Example: Subtle parallax effect on mouse move
document.addEventListener('mousemove', (e) => {
    const circles = document.querySelectorAll('.circle');
    const moveX = (e.clientX * 0.05);
    const moveY = (e.clientY * 0.05);
    
    circles.forEach(circle => {
        circle.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});
