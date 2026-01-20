/**
 * Project Filter Module
 * Handles filtering and rendering of project cards
 */

class ProjectFilter {
    constructor() {
        this.currentFilter = 'all';
        this.projects = projectsData;
        this.init();
    }

    /**
     * Initialize filter system
     */
    init() {
        this.cacheElements();
        this.bindEvents();
        this.render();
    }

    /**
     * Cache DOM elements
     */
    cacheElements() {
        this.projectsGrid = document.getElementById('projectsGrid');
        this.projectsEmpty = document.getElementById('projectsEmpty');
        this.filterBtns = document.querySelectorAll('.filter-btn');
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e));
        });
    }

    /**
     * Handle filter button click
     */
    handleFilter(e) {
        const filter = e.target.dataset.filter;
        this.currentFilter = filter;

        // Update active button state
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        // Fade out existing cards
        const existingCards = this.projectsGrid.querySelectorAll('.project-card');
        existingCards.forEach(card => card.classList.add('fade-out'));

        // Render after fade animation
        setTimeout(() => {
            this.render();

            // Re-trigger scroll animations for new cards
            if (window.scrollAnimations) {
                scrollAnimations.reObserveProjects();
            }
        }, 300);
    }

    /**
     * Get filtered projects
     */
    getFilteredProjects() {
        return filterProjectsByCategory(this.currentFilter);
    }

    /**
     * Create HTML for a project card
     */
    createProjectCardHTML(project) {
        // Use placeholder gradient if no image
        const imageHtml = project.image && project.image.includes('assets')
            ? `<img src="${project.image}" alt="${project.title}" class="project-image">`
            : `<div class="project-image" style="background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);"></div>`;

        const tagsHtml = project.tags
            .map(tag => `<span class="project-tag">${this.escapeHtml(tag)}</span>`)
            .join('');

        return `
            <div class="project-card" data-id="${project.id}">
                ${imageHtml}
                <div class="project-content">
                    <h3 class="project-title">${this.escapeHtml(project.title)}</h3>
                    <p class="project-description">${this.escapeHtml(project.description)}</p>
                    <div class="project-tags">
                        ${tagsHtml}
                    </div>
                    <div class="project-links">
                        <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer"
                           class="project-link project-link-demo">
                            Live Demo
                        </a>
                        <a href="${project.codeUrl}" target="_blank" rel="noopener noreferrer"
                           class="project-link project-link-code">
                            View Code
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Render projects to DOM
     */
    render() {
        const filteredProjects = this.getFilteredProjects();

        // Show empty state if no projects
        if (filteredProjects.length === 0) {
            this.projectsGrid.innerHTML = '';
            this.projectsEmpty.classList.remove('hidden');
            return;
        }

        // Hide empty state
        this.projectsEmpty.classList.add('hidden');

        // Render projects
        const html = filteredProjects
            .map(project => this.createProjectCardHTML(project))
            .join('');

        this.projectsGrid.innerHTML = html;
    }
}

// Initialize project filter
let projectFilter;
document.addEventListener('DOMContentLoaded', () => {
    projectFilter = new ProjectFilter();
});