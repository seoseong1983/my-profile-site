/**
 * Scroll Animations Module
 * Uses Intersection Observer API for performant scroll-triggered animations
 */

class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };
        this.init();
    }

    /**
     * Initialize scroll animations
     */
    init() {
        this.setupObservers();
    }

    /**
     * Set up Intersection Observers
     */
    setupObservers() {
        // Observer for sections
        this.sectionObserver = new IntersectionObserver(
            (entries) => this.handleSectionIntersection(entries),
            this.observerOptions
        );

        // Observer for project cards
        this.projectObserver = new IntersectionObserver(
            (entries) => this.handleProjectIntersection(entries),
            { ...this.observerOptions, rootMargin: '0px 0px -50px 0px' }
        );

        // Observe all sections with fade-in-section class
        document.querySelectorAll('.fade-in-section').forEach(section => {
            this.sectionObserver.observe(section);
        });

        // Observe project cards when they're added to DOM
        this.observeProjects();
    }

    /**
     * Handle section intersection
     */
    handleSectionIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }

    /**
     * Handle project card intersection (with stagger effect)
     */
    handleProjectIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }

    /**
     * Observe all project cards
     */
    observeProjects() {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            this.projectObserver.observe(card);
        });
    }

    /**
     * Re-observe projects (called after filter changes)
     */
    reObserveProjects() {
        // Remove is-visible class from all cards
        document.querySelectorAll('.project-card').forEach(card => {
            card.classList.remove('is-visible');
        });

        // Re-observe with fresh observers
        setTimeout(() => {
            this.observeProjects();
        }, 50);
    }
}

// Initialize scroll animations
let scrollAnimations;
document.addEventListener('DOMContentLoaded', () => {
    scrollAnimations = new ScrollAnimations();
});