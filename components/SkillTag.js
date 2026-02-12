class SkillTag extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: inline-block;
                    background-color: var(--secondary-color, #6c757d);
                    color: white;
                    padding: 0.5rem 1rem;
                    border-radius: 1rem;
                    margin-right: 0.5rem;
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                }
            </style>
            <slot></slot>
        `;
    }
}

customElements.define('skill-tag', SkillTag);
