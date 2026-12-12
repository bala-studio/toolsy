
// =================================
// TOOLSY - THEME CONTROLLER
// =================================

const ThemeController = {
    init() {
        const savedTheme = localStorage.getItem('toolsy-theme');
        const preferredTheme = window.matchMedia(
            '(prefers-color-scheme: dark)'
        ).matches ? 'dark' : 'light';

        this.setTheme(savedTheme || preferredTheme);
    },

    setTheme(theme) {
        if (!['dark', 'light'].includes(theme)) {
            theme = 'dark';
        }

        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('toolsy-theme', theme);
    },

    toggle() {
        const currentTheme =
            document.documentElement.getAttribute('data-theme') || 'dark';

        this.setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    },

    getCurrentTheme() {
        return document.documentElement.getAttribute('data-theme') || 'dark';
    }
};

// Initialize theme when the page loads
document.addEventListener('DOMContentLoaded', () => {
    ThemeController.init();
});
