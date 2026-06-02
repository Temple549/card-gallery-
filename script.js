document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const toggleIcon = document.getElementById('toggleIcon');
    const toggleText = document.getElementById('toggleText');
    const htmlElement = document.documentElement;
    const cards = document.querySelectorAll('.product-card');

    // --- 1. STAGGERED FADE-IN ANIMATION ---
    // Loops through each card and reveals them sequentially
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('visible');
        }, index * 150); // 150ms structural step-delay per card
    });

    // --- 2. THEME SWITCH ENGINE ---
    themeToggle.addEventListener('click', () => {
        if (htmlElement.classList.contains('dark')) {
            // Transition to Light Theme
            htmlElement.classList.remove('dark');
            htmlElement.classList.add('light');
            toggleIcon.textContent = '🌙';
            toggleText.textContent = 'Dark Mode';
        } else {
            // Transition to Dark Theme
            htmlElement.classList.remove('light');
            htmlElement.classList.add('dark');
            toggleIcon.textContent = '☀️';
            toggleText.textContent = 'Light Mode';
        }
    });
});