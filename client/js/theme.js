// Dark/Light Theme Toggle
document.addEventListener('DOMContentLoaded', () => {
    const topBar = document.querySelector('.top-bar-left');
    if (!topBar) return;
    
    const themeToggle = document.createElement('button');
    themeToggle.id = 'themeToggle';
    themeToggle.className = 'theme-toggle';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    topBar.appendChild(themeToggle);
    
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme, themeToggle);
    
    themeToggle.addEventListener('click', () => toggleTheme(themeToggle));
});

function toggleTheme(btn) {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme, btn);
}

function updateThemeIcon(theme, btn) {
    if (btn) {
        btn.innerHTML = theme === 'light' 
            ? '<i class="fas fa-moon"></i>' 
            : '<i class="fas fa-sun"></i>';
    }
}