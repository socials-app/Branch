import fs from 'fs/promises';
import path from 'path';

/**
 * Generates a structured prompt for the task based on the mode.
 * Deduplicates instructions between the master prompt and the mode instructions.
 * @param {string} task The task description.
 * @param {'low' | 'medium' | 'high'} mode The adaptive thinking mode.
 * @param {string} context The loaded context string.
 * @returns {Promise<string>}
 */
export async function executeThinking(task, mode = 'medium', context = '') {
  const baseDir = process.cwd();
  const masterPromptPath = path.join(baseDir, 'core', 'master_prompt.md');
  const masterPrompt = await fs.readFile(masterPromptPath, 'utf8');

  console.log(`[ThinkingPipeline] Generating structured prompt in [${mode.toUpperCase()}] mode.`);

  // To avoid duplicate instructions, we will inject the mode-specific execution guide
  // after the context and task definition, without repeating the base rules.
  const finalPrompt = `
${masterPrompt}

---

# 🎯 ACTIVE TASK: ${task}

## 🔍 CONTEXT
${context}

## ⚡ MODE: ${mode.toUpperCase()}
Follow the **${mode.toUpperCase()}** thinking pipeline from the rules above for this task. 
Ensure the output follows the required structure:
- Start with a clear phase header for each step in the pipeline.
- For HIGH mode, calculate and include the Decision Matrix results.
- If a NO-GO decision is reached, explain the risk and stop.

---

## 🚀 INSTRUCTION
Execute only the active task above using the Branch Thinking Engine logic.
`;

  return finalPrompt;
}
