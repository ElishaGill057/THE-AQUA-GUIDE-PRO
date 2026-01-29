// ====================================
// DARK/LIGHT MODE TOGGLE
// ====================================

// Get saved theme from localStorage or default to light
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// Create theme toggle button
const themeToggle = document.createElement('button');
themeToggle.className = 'theme-toggle';
themeToggle.setAttribute('aria-label', 'Toggle theme');
themeToggle.innerHTML = savedTheme === 'dark' ? '☀️' : '🌙';

document.body.appendChild(themeToggle);

// Toggle theme
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update button icon
    themeToggle.innerHTML = newTheme === 'dark' ? '☀️' : '🌙';
    
    // Add animation
    themeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        themeToggle.style.transform = 'rotate(0deg)';
    }, 300);
    
    console.log(`Theme switched to: ${newTheme}`);
});

console.log('🎨 Theme toggle loaded! Current theme:', savedTheme);
