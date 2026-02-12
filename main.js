import './components/SkillTag.js';
import './components/RoleCard.js';
import './components/JobRoleForm.js';
import './components/AiAnalyzer.js';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('job-role-form');
    const card = document.querySelector('role-card');

    form.addEventListener('form-change', (e) => {
        const { name, value } = e.detail;
        card.setAttribute(name, value);
    });
});
