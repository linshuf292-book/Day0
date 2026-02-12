const knowledgeBase = {
    automation: ['data entry', 'reporting', 'scheduling', 'processing', 'excel'],
    augmentation: ['analysis', 'planning', 'designing', 'writing', 'power bi'],
    human: ['strategy', 'leadership', 'coaching', 'relationship', 'development']
};

export function analyzeJob(jobTitle, jobDescription, tasks) {
    let automationScore = 0;
    let augmentationScore = 0;
    let humanScore = 0;

    const allText = [jobTitle, jobDescription, ...tasks.map(t => `${t.task} ${t.tools} ${t.skills}`)].join(' ').toLowerCase();

    knowledgeBase.automation.forEach(keyword => {
        if (allText.includes(keyword)) automationScore++;
    });

    knowledgeBase.augmentation.forEach(keyword => {
        if (allText.includes(keyword)) augmentationScore++;
    });

    knowledgeBase.human.forEach(keyword => {
        if (allText.includes(keyword)) humanScore++;
    });

    const total = automationScore + augmentationScore + humanScore;
    const percentages = {
        automation: total === 0 ? 0 : (automationScore / total) * 100,
        augmentation: total === 0 ? 0 : (augmentationScore / total) * 100,
        human: total === 0 ? 0 : (humanScore / total) * 100
    };

    let qualitativeAnalysis = "";
    if (percentages.automation > 50) {
        qualitativeAnalysis = 'This role has a high potential for automation. Consider redesigning the job to focus on more strategic tasks.';
    } else if (percentages.augmentation > 50) {
        qualitativeAnalysis = 'This role has a high potential for augmentation. AI tools could significantly enhance productivity and decision-making.';
    } else {
        qualitativeAnalysis = 'This role appears to be centered on uniquely human skills. AI can still play a supportive role, but the core functions require human ingenuity.';
    }

    return {
        percentages,
        qualitativeAnalysis
    };
}
