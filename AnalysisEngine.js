import { linkedInKnowledgeBase } from './LinkedInKnowledgeBase.js';

const knowledgeBase = {
    automation: ['data entry', 'reporting', 'scheduling', 'processing', 'excel', 'repetitive', 'routine'],
    augmentation: ['analysis', 'planning', 'designing', 'writing', 'power bi', 'optimize', 'troubleshoot'],
    human: ['strategy', 'leadership', 'coaching', 'relationship', 'development', 'negotiation', 'emotional intelligence']
};

export function analyzeJob(jobTitle, jobDescription, tasks) {
    let automationScore = 0;
    let augmentationScore = 0;
    let humanScore = 0;
    let uncertaintyScore = 0;

    // Initial scoring based on title and description
    const jobHeaderText = `${jobTitle} ${jobDescription}`.toLowerCase();
    knowledgeBase.automation.forEach(keyword => {
        if (jobHeaderText.includes(keyword)) automationScore++;
    });
    knowledgeBase.augmentation.forEach(keyword => {
        if (jobHeaderText.includes(keyword)) augmentationScore++;
    });
    knowledgeBase.human.forEach(keyword => {
        if (jobHeaderText.includes(keyword)) humanScore++;
    });

    // Task-specific scoring
    tasks.forEach(task => {
        const taskText = `${task.task} ${task.tools} ${task.skills}`.toLowerCase();
        if (!taskText.trim()) return; // Skip empty tasks

        let isClassified = false;

        knowledgeBase.automation.forEach(keyword => {
            if (taskText.includes(keyword)) {
                automationScore++;
                isClassified = true;
            }
        });

        knowledgeBase.augmentation.forEach(keyword => {
            if (taskText.includes(keyword)) {
                augmentationScore++;
                isClassified = true;
            }
        });

        knowledgeBase.human.forEach(keyword => {
            if (taskText.includes(keyword)) {
                humanScore++;
                isClassified = true;
            }
        });

        if (!isClassified) {
            uncertaintyScore++;
        }
    });

    const total = automationScore + augmentationScore + humanScore + uncertaintyScore;
    if (total === 0) {
        return {
            percentages: { automation: 0, augmentation: 0, human: 0, uncertainty: 100 },
            qualitativeAnalysis: "Please enter a job title, description, and at least one task to begin the analysis."
        };
    }

    const percentages = {
        automation: (automationScore / total) * 100,
        augmentation: (augmentationScore / total) * 100,
        human: (humanScore / total) * 100,
        uncertainty: (uncertaintyScore / total) * 100,
    };

    const roundedAutomation = Math.round(percentages.automation);
    const roundedAugmentation = Math.round(percentages.augmentation);
    const roundedHuman = Math.round(percentages.human);
    const roundedUncertainty = Math.round(percentages.uncertainty);

    let qualitativeAnalysis = "### Detailed Job Redesign Analysis\n\n";
    const primaryCategory = Object.keys(percentages).reduce((a, b) => percentages[a] > percentages[b] ? a : b);

    switch (primaryCategory) {
        case 'automation':
            qualitativeAnalysis += `**High Potential for Automation:** With **${roundedAutomation}%** of tasks suited for automation, a significant portion of this role involves repetitive or data-driven tasks. \n\n**Recommendation:** Identify the most time-consuming, routine tasks and explore AI tools to automate them. This could free up the employee to focus on higher-value activities. Look into robotic process automation (RPA) or specific software that handles data processing and reporting. A further **${roundedAugmentation}%** of tasks could be augmented by AI.`;
            break;
        case 'augmentation':
            qualitativeAnalysis += `**Prime for Augmentation:** This role can be significantly enhanced with AI tools, with **${roundedAugmentation}%** of tasks suitable for augmentation. The tasks involve complex analysis, planning, or creative work where AI can act as a powerful assistant. \n\n**Recommendation:** Introduce AI-powered tools for data analysis (like Power BI with AI features), content creation assistants, or design tools. This will boost productivity and improve work quality. An additional **${roundedAutomation}%** of tasks show potential for full automation.`;
            break;
        case 'human':
            qualitativeAnalysis += `**Human-Centric Role:** The core responsibilities of this job, making up **${roundedHuman}%** of the tasks, rely heavily on uniquely human skills like leadership, strategic thinking, and relationship building. \n\n**Recommendation:** Focus on leveraging AI to support, not replace, these core functions. AI can handle administrative tasks (scheduling, email sorting) to free up more time for strategic work. About **${roundedAugmentation}%** of the tasks can be augmented with AI to provide data-driven insights for better decision-making.`;
            break;
        case 'uncertainty':
             qualitativeAnalysis += `**High Uncertainty (${roundedUncertainty}%):** The tasks for this role are not clearly defined or do not align well with the analysis model. \n\n**Recommendation:** Please provide more specific details about the tasks, tools, and skills required. Use descriptive language and avoid jargon where possible. The more detailed the input, the more accurate the analysis will be.`;
             break;
    }

    if (percentages.uncertainty > 20 && primaryCategory !== 'uncertainty') {
        qualitativeAnalysis += `\n\n**Note on Uncertainty:** There is a ${roundedUncertainty}% level of uncertainty in this analysis. This suggests some tasks are not well-defined. Refining the task descriptions could yield a more precise analysis.`;
    }

    return {
        percentages,
        qualitativeAnalysis
    };
}

export function benchmarkAnalysis(jobTitle) {
    const title = jobTitle.toLowerCase();
    if (linkedInKnowledgeBase[title]) {
        const benchmark = linkedInKnowledgeBase[title];
        return {
            found: true,
            title: jobTitle,
            commonTasks: benchmark.commonTasks,
            augmentationRecommendations: benchmark.augmentationRecommendations
        };
    } else {
        return {
            found: false,
            message: "This job title was not found in our knowledge base. The benchmark analysis is most effective for common job titles."
        };
    }
}

export function analyzeCommonSkillsAndTools(history) {
    const skillCounts = {};
    const toolCounts = {};

    history.forEach(entry => {
        entry.tasks.forEach(task => {
            if (task.skills) {
                const skills = task.skills.split(',').map(s => s.trim().toLowerCase()).filter(s => s);
                skills.forEach(skill => {
                    skillCounts[skill] = (skillCounts[skill] || 0) + 1;
                });
            }
            if (task.tools) {
                const tools = task.tools.split(',').map(t => t.trim().toLowerCase()).filter(t => t);
                tools.forEach(tool => {
                    toolCounts[tool] = (toolCounts[tool] || 0) + 1;
                });
            }
        });
    });

    const sortedSkills = Object.entries(skillCounts)
        .map(([skill, count]) => ({ skill, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

    const sortedTools = Object.entries(toolCounts)
        .map(([tool, count]) => ({ tool, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

    return {
        skills: sortedSkills,
        tools: sortedTools,
    };
}
