var toggleBtn;

function toggleBtnClicked(e) {
    if (e) e.preventDefault();
    const current = document.documentElement.getAttribute('data-color');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-color', next);
    localStorage.setItem('blog-theme', next);
    updateBtnText(next);
}

function init() {
    toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
        toggleBtn.style.cursor = 'pointer'; // 因為 <a> 沒有 href，補上手指游標提示可點擊
        toggleBtn.addEventListener('click', toggleBtnClicked);
    }

    const theme = localStorage.getItem('blog-theme');
    if (theme === null) {
        const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initial = isDarkMode ? 'dark' : 'light';
        document.documentElement.setAttribute('data-color', initial);
        updateBtnText(initial);
    } else {
        document.documentElement.setAttribute('data-color', theme);
        updateBtnText(theme);
    }
}

function updateBtnText(theme) {
    if (toggleBtn) {
        toggleBtn.textContent = theme !== 'dark' ? '🌻' : '🌿';
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}