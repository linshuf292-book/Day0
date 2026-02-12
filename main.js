import './components/TasksTable.js';
import './components/AnalysisDashboard.js';
import { analyzeJob } from './AnalysisEngine.js';

document.addEventListener('DOMContentLoaded', () => {
    const jobTitleEl = document.getElementById('jobTitle');
    const jobDescriptionEl = document.getElementById('jobDescription');
    const tasksTableEl = document.querySelector('tasks-table');
    const analysisDashboardEl = document.querySelector('analysis-dashboard');

    function performAnalysis() {
        const jobTitle = jobTitleEl.value;
        const jobDescription = jobDescriptionEl.value;
        const tasks = tasksTableEl.getTasks();
        
        const analysis = analyzeJob(jobTitle, jobDescription, tasks);
        analysisDashboardEl.updateDashboard(analysis);
    }

    jobTitleEl.addEventListener('input', performAnalysis);
    jobDescriptionEl.addEventListener('input', performAnalysis);
    tasksTableEl.addEventListener('tasks-updated', performAnalysis);
});
