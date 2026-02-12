import './components/TasksTable.js';
import './components/AnalysisDashboard.js';
import './components/BenchmarkAnalysis.js';
import './components/HistoryPanel.js';
import './components/SkillsAndToolsAnalysis.js';
import { analyzeJob, benchmarkAnalysis, analyzeCommonSkillsAndTools } from './AnalysisEngine.js';

document.addEventListener('DOMContentLoaded', () => {
    const jobTitleEl = document.getElementById('jobTitle');
    const jobDescriptionEl = document.getElementById('jobDescription');
    const tasksTableEl = document.querySelector('tasks-table');
    const analysisDashboardEl = document.querySelector('analysis-dashboard');
    const benchmarkAnalysisEl = document.querySelector('benchmark-analysis');
    const historyPanelEl = document.querySelector('history-panel');
    const skillsAndToolsAnalysisEl = document.querySelector('skills-and-tools-analysis');
    const saveAnalysisBtn = document.getElementById('saveAnalysis');

    let analysisHistory = JSON.parse(localStorage.getItem('analysisHistory')) || [];

    function performAnalysis() {
        const jobTitle = jobTitleEl.value;
        const jobDescription = jobDescriptionEl.value;
        const tasks = tasksTableEl.getTasks();

        const analysis = analyzeJob(jobTitle, jobDescription, tasks);
        analysisDashboardEl.updateDashboard(analysis);

        const benchmark = benchmarkAnalysis(jobTitle);
        benchmarkAnalysisEl.updateBenchmark(benchmark, tasks);
    }

    function performCommonSkillsAndToolsAnalysis() {
        const commonAnalysis = analyzeCommonSkillsAndTools(analysisHistory);
        skillsAndToolsAnalysisEl.updateAnalysis(commonAnalysis);
    }

    function saveAnalysis() {
        const newAnalysis = {
            jobTitle: jobTitleEl.value,
            jobDescription: jobDescriptionEl.value,
            tasks: tasksTableEl.getTasks(),
            timestamp: new Date().toISOString()
        };
        analysisHistory.unshift(newAnalysis); // Add to the beginning
        if (analysisHistory.length > 10) { // Keep only the last 10
            analysisHistory.pop();
        }
        localStorage.setItem('analysisHistory', JSON.stringify(analysisHistory));
        historyPanelEl.updateHistory(analysisHistory);
        performCommonSkillsAndToolsAnalysis(); // Re-run the common skills analysis
        alert('Analysis saved!');
    }

    function loadAnalysisFromHistory(index) {
        const selectedAnalysis = analysisHistory[index];
        jobTitleEl.value = selectedAnalysis.jobTitle;
        jobDescriptionEl.value = selectedAnalysis.jobDescription;
        tasksTableEl.setTasks(selectedAnalysis.tasks);
        performAnalysis();
    }

    jobTitleEl.addEventListener('input', performAnalysis);
    jobDescriptionEl.addEventListener('input', performAnalysis);
    tasksTableEl.addEventListener('tasks-updated', performAnalysis);
    saveAnalysisBtn.addEventListener('click', saveAnalysis);
    historyPanelEl.addEventListener('history-selected', (e) => {
        loadAnalysisFromHistory(e.detail.index);
    });

    // Initial Load
    historyPanelEl.updateHistory(analysisHistory);
    if (analysisHistory.length > 0) {
        loadAnalysisFromHistory(0); // Load the most recent analysis
    }
    performCommonSkillsAndToolsAnalysis(); // Perform initial analysis of skills/tools
});
