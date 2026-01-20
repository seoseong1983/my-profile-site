/**
 * Theme Toggle Module
 * Handles dark/light mode switching with localStorage persistence
 */

class ThemeManager {
    constructor() {
        this.STORAGE_KEY = 'portfolio-theme';
        // 저장된 테마가 없으면 다크 모드를 기본값으로 사용
        this.currentTheme = this.getStoredTheme() || 'dark';
        this.init();
    }

    /**
     * Initialize theme system
     */
    init() {
        this.cacheElements();
        this.applyTheme(this.currentTheme);
        this.bindEvents();
    }

    /**
     * Cache DOM elements
     */
    cacheElements() {
        this.themeToggleBtn = document.getElementById('themeToggle');
        this.sunIcon = this.themeToggleBtn.querySelector('.sun-icon');
        this.moonIcon = this.themeToggleBtn.querySelector('.moon-icon');
        this.htmlElement = document.documentElement;
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());

        // Listen for system theme changes
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)')
                .addEventListener('change', (e) => {
                    if (!this.getStoredTheme()) {
                        this.applyTheme(e.matches ? 'dark' : 'light');
                    }
                });
        }
    }

    /**
     * Get stored theme from localStorage
     */
    getStoredTheme() {
        try {
            return localStorage.getItem(this.STORAGE_KEY);
        } catch (error) {
            console.warn('Failed to get stored theme:', error);
            return null;
        }
    }

    /**
     * Get system theme preference
     */
    getSystemTheme() {
        if (window.matchMedia) {
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        return 'light';
    }

    /**
     * Apply theme to document
     */
    applyTheme(theme) {
        this.currentTheme = theme;

        if (theme === 'dark') {
            this.htmlElement.classList.add('dark');
            this.sunIcon.classList.add('hidden');
            this.moonIcon.classList.remove('hidden');
        } else {
            this.htmlElement.classList.remove('dark');
            this.sunIcon.classList.remove('hidden');
            this.moonIcon.classList.add('hidden');
        }

        // Save to localStorage
        try {
            localStorage.setItem(this.STORAGE_KEY, theme);
        } catch (error) {
            console.warn('Failed to save theme:', error);
        }
    }

    /**
     * Toggle between light and dark themes
     */
    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(newTheme);
    }
}

// Initialize theme manager on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
});