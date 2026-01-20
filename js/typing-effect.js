/**
 * Typing Effect Module
 * Creates typewriter animation for hero section
 */

class TypingEffect {
    constructor(element, texts, options = {}) {
        this.element = element;
        this.texts = texts;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;

        // Configurable options
        this.options = {
            typingSpeed: options.typingSpeed || 100,
            deletingSpeed: options.deletingSpeed || 50,
            pauseTime: options.pauseTime || 2000,
            loop: options.loop !== false
        };

        this.init();
    }

    /**
     * Initialize typing effect
     */
    init() {
        if (!this.element || this.texts.length === 0) {
            console.error('TypingEffect: Invalid element or texts');
            return;
        }

        // Start typing after a short delay
        setTimeout(() => this.type(), 500);
    }

    /**
     * Main typing logic
     */
    type() {
        const currentText = this.texts[this.textIndex];

        // Calculate what to display
        if (this.isDeleting) {
            // Remove character
            this.charIndex--;
            this.element.textContent = currentText.substring(0, this.charIndex);
        } else {
            // Add character
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        // Determine next action
        let nextDelay = this.isDeleting ? this.options.deletingSpeed : this.options.typingSpeed;

        // Finished typing current text
        if (!this.isDeleting && this.charIndex === currentText.length) {
            nextDelay = this.options.pauseTime;
            this.isDeleting = true;
        }

        // Finished deleting current text
        if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex++;

            // Loop back to start or stop
            if (this.textIndex >= this.texts.length) {
                if (this.options.loop) {
                    this.textIndex = 0;
                } else {
                    // Stop animation, show last text
                    this.textIndex = this.texts.length - 1;
                    this.element.textContent = this.texts[this.textIndex];
                    return;
                }
            }

            nextDelay = 500; // Brief pause before next text
        }

        // Continue animation
        setTimeout(() => this.type(), nextDelay);
    }
}

// Initialize typing effect
document.addEventListener('DOMContentLoaded', () => {
    const typingElement = document.getElementById('typingText');

    const texts = [
        'AI기획자 / AI팀장',
        'AI 혁신가',
        '데이터 드리븐 리더'
    ];

    new TypingEffect(typingElement, texts, {
        typingSpeed: 80,
        deletingSpeed: 40,
        pauseTime: 2000,
        loop: true
    });
});