# AI Job Role Designer - Blueprint

## Overview

This application is a web-based tool designed to assist HR professionals and team leaders in designing and defining job roles in the context of AI transformation. It provides a structured interface for creating new roles, suggesting relevant skills, and generating job descriptions. The application also includes an AI-powered analysis tool to evaluate job roles for their automation or augmentation potential.

## Design and Features (Version 1.0)

*   **Status:** Implemented

### Visual Design

*   **Aesthetic:** Modern, clean, and professional with a "bold" feel.
*   **Color Palette:** A vibrant palette with a mix of professional blues, energetic accents, and neutral grays.
*   **Typography:** Expressive and hierarchical fonts to guide the user's attention.
*   **Layout:** A responsive layout for a seamless experience on different devices.
*   **Effects:** Subtle noise texture, multi-layered drop shadows, and glow effects on interactive elements.

### Core Features

*   **Job Role Creation Form:** A form for inputting job role details (title, department, summary, etc.).
*   **Real-time Preview:** A `role-card` component that updates in real-time.
*   **AI-Powered Suggestions (Mocked):** A "Generate with AI" button to pre-fill the form with sample data.
*   **Component-Based Architecture:** Using Web Components (`<job-role-form>`, `<role-card>`, `<skill-tag>`).

## AI-Powered Job Analysis (Version 2.0)

*   **Status:** Implemented

1.  **Update `blueprint.md`:** Document the new AI analysis feature. (Completed)
2.  **Create a New `ai-analyzer` Web Component:** This component will provide the UI for the new feature.
    *   A `<textarea>` for users to paste a job description or role details.
    *   An "Analyze" button to trigger the analysis.
    *   A dedicated area to display the analysis results. (Completed)
3.  **Implement (Simulated) AI Analysis Logic:**
    *   **Keyword-based Skill Extraction:** The logic will scan the input text for predefined keywords associated with specific skills. (Completed)
    *   **Automation/Augmentation Quantification:** Each keyword will have an associated "automation potential" score. (Completed)
    *   **Generate Advice:** Based on the calculated percentage, the tool will advise whether the role is a good candidate for **Automation**, **Augmentation**, or is primarily **Human-Centric**. (Completed)
4.  **Integrate the New Component:**
    *   Add the `<ai-analyzer>` component to the `index.html` file. (Completed)
    *   Import and register the new component in `main.js`. (Completed)
    *   Add styles for the new component to ensure it matches the existing design aesthetic. (Completed)
5.  **Review and Refine:** Test the new feature for functionality and user experience. (Completed)

