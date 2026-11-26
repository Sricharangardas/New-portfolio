const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add('active'));
}

const themeToggle = document.querySelector('.theme-toggle');
const themeLabel = themeToggle?.querySelector('.theme-toggle-label');

function setTheme(theme) {
    const isEditorial = theme === 'editorial';
    document.body.dataset.theme = isEditorial ? 'editorial' : 'ios';
    themeToggle.setAttribute('aria-pressed', String(isEditorial));
    themeToggle.setAttribute('aria-label', isEditorial ? 'Switch to iOS theme' : 'Switch to editorial theme');
    themeLabel.textContent = isEditorial ? 'iOS view' : 'Editorial view';
    try {
        localStorage.setItem('portfolio-theme', isEditorial ? 'editorial' : 'ios');
    } catch {
        // The theme still works for this visit if browser storage is unavailable.
    }
}

if (themeToggle && themeLabel) {
    let savedTheme = 'ios';
    try {
        savedTheme = localStorage.getItem('portfolio-theme') || 'ios';
    } catch {
        // Use the default theme when browser storage is unavailable.
    }
    setTheme(savedTheme);
    themeToggle.addEventListener('click', () => {
        setTheme(document.body.dataset.theme === 'editorial' ? 'ios' : 'editorial');
    });
}
