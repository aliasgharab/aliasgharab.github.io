// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get the toggle button and its icon
    const toggleBtn = document.getElementById('darkModeToggle');
    const toggleIcon = toggleBtn.querySelector('i');

    // Check user's saved preference or system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');

    // Function to set theme
    function setTheme(isDark) {
        if (isDark) {
            document.body.classList.add('dark-mode');
            toggleIcon.className = 'fa-solid fa-sun';
            toggleBtn.setAttribute('aria-label', 'Switch to light mode');
        } else {
            document.body.classList.remove('dark-mode');
            toggleIcon.className = 'fa-solid fa-moon';
            toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
        }
    }
    
    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        setTheme(true);
    } else if (savedTheme === 'light') {
        setTheme(false);
    }
    
    // Toggle theme on button click
    toggleBtn.addEventListener('click', function() {
        const isDark = !document.body.classList.contains('dark-mode');
        setTheme(isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
});