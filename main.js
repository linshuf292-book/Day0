import './components/TasksTable.js';
import './components/AnalysisDashboard.js';
import './components/BenchmarkAnalysis.js';
import { analyzeJob, benchmarkAnalysis } from './AnalysisEngine.js';

document.addEventListener('DOMContentLoaded', () => {
    const jobTitleEl = document.getElementById('jobTitle');
    const jobDescriptionEl = document.getElementById('jobDescription');
    const tasksTableEl = document.querySelector('tasks-table');
    const analysisDashboardEl = document.querySelector('analysis-dashboard');
    const benchmarkAnalysisEl = document.querySelector('benchmark-analysis');

    function performAnalysis() {
        const jobTitle = jobTitleEl.value;
        const jobDescription = jobDescriptionEl.value;
        const tasks = tasksTableEl.getTasks();
        
        const analysis = analyzeJob(jobTitle, jobDescription, tasks);
        analysisDashboardEl.updateDashboard(analysis);

        const benchmark = benchmarkAnalysis(jobTitle);
        benchmarkAnalysisEl.updateBenchmark(benchmark);
    }

    jobTitleEl.addEventListener('input', performAnalysis);
    jobDescriptionEl.addEventListener('input', performAnalysis);
    tasksTableEl.addEventListener('tasks-updated', performAnalysis);
});
