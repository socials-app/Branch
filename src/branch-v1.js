import fs from 'fs/promises';
import path from 'path';
import { compressMemoryV100 } from './compression.js';
import { saveMemory } from './memory.js';

/**
 * V101 Semantic Fragment Kernel
 * Surgical context injection based on section-level relevance.
 */
export async function runLifecycleV101(task, taskType, complexity, mode = 'medium') {
  console.log('--- [Branch V101] SEMANTIC KERNEL BOOT ---');
  
  const baseDir = process.cwd();

  // 1. Self-Healing Auditor
  await preFlightAudit(baseDir);

  // 2. Authoritative State & Working Memory
  const summary = await fs.readFile(path.join(baseDir, 'compressed', 'system_summary.md'), 'utf8');
  const ultra = await fs.readFile(path.join(baseDir, 'compressed', 'ultra_context.md'), 'utf8');
  
  let context = `# 📑 SYSTEM STATE\n${summary}\n\n# 🧠 WORKING MEMORY\n${ultra}\n\n`;

  // 3. Semantic Fragment Engine (Controlled Optimization)
  const stopWords = ['create', 'update', 'delete', 'implement', 'make', 'change', 'remove', 'add', 'fix', 'refactor', 'test', 'using', 'with', 'from', 'into', 'about', 'build', 'this', 'that'];
  const taskKeywords = task.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).filter(kw => kw.length > 3 && !stopWords.includes(kw));
  const folders = ['core', 'intelligence'];

  let rankedFragments = [];

  for (const folder of folders) {
      try {
          const files = await fs.readdir(path.join(baseDir, folder));
          for (const file of files) {
              const content = await fs.readFile(path.join(baseDir, folder, file), 'utf8');
              const fragments = content.split(/^###\s|^---\s/m);
              
              for (const frag of fragments) {
                  const score = calculateRelevance(frag, taskKeywords);
                  if (score > 0) rankedFragments.push({ file, frag, score });
              }
          }
      } catch (err) {}
  }

  // Sort by score descending
  rankedFragments.sort((a, b) => b.score - a.score);

  // Apply Diversity Control & Top-K Injection
  let fileCounts = {};
  let diverseFragments = [];
  for (const item of rankedFragments) {
      if ((fileCounts[item.file] || 0) < 2) {
          diverseFragments.push(item);
          fileCounts[item.file] = (fileCounts[item.file] || 0) + 1;
      }
  }

  const maxChars = 8000;
  let currentChars = 0;
  const topK = Math.min(5, diverseFragments.length);
  
  for (let i = 0; i < topK; i++) {
      const { file, frag, score } = diverseFragments[i];
      if (currentChars + frag.length > maxChars) break; // Strict context limit
      
      console.log(`[SEMANTIC] Injecting Fragment from ${file} (Score: ${score.toFixed(2)})`);
      context += `## 📄 ${file.toUpperCase()} (TF-IDF: ${score.toFixed(2)})\n${frag.trim()}\n\n`;
      currentChars += frag.length;
  }

  // 4. Inlined Routing & Prompt Synthesis
  const model = taskType === 'architecture' ? 'claude' : (taskType === 'code' ? 'gpt' : 'claude');
  console.log(`[KERNEL] Routing ${taskType} -> ${model} (Scale: ${complexity})`);

  let basePrompt = '';
  if (mode === 'high') {
    basePrompt = await fs.readFile(path.join(baseDir, 'core', 'master_prompt.md'), 'utf8');
  } else {
    basePrompt = `# 🕶️ SHADOW [${mode.toUpperCase()}] :: Critic-First Always.`;
  }

  const thinkingPrompt = `
${basePrompt}

---

# 🎯 TASK: ${task}

## 🔍 SEMANTIC CONTEXT (Surgical Injection)
${context}

---

## 🚀 EXECUTION
Execute task using surgical context. Output exactly once.
  `;

  console.log('\n--- 🧠 V101 SEMANTIC PROMPT ---\n');
  console.log(thinkingPrompt);
  console.log('\n--- END OF PROMPT ---\n');

  // 5. Memory Entry & Reconciliation
  const memTitle = task.toLowerCase().replace(/\s+/g, '_');
  const memContent = `
[TASK: ${task}] [TOPIC: ${taskType.toUpperCase()}]
[DECISION] V101 Semantic Engine operational. Surgical fragment loading active.
[REASON] Maximum token efficiency and precision for large repositories.
[STATUS: PRODUCTION]
  `;
  
  await saveMemory('decisions', memTitle, memContent);
  await compressMemoryV100();

  console.log('--- [Branch V101] LIFECYCLE COMPLETE ---');
}

/**
 * Calculates a TF-IDF Lite relevance score.
 */
function calculateRelevance(text, keywords) {
    if (keywords.length === 0) return 0;
    const lowerText = text.toLowerCase();
    const fragWords = lowerText.split(/\W+/).filter(w => w.length > 3);
    if (fragWords.length === 0) return 0;

    let matchCount = 0;
    keywords.forEach(kw => {
        const regex = new RegExp(`\\b${kw}\\b`, 'g');
        const matches = lowerText.match(regex);
        if (matches) matchCount += matches.length;
    });

    if (matchCount === 0) return 0;

    // Term Frequency
    let score = (matchCount / fragWords.length) * 10;
    
    // Header Boost: If keyword is in first line
    const firstLine = lowerText.split('\n')[0];
    keywords.forEach(kw => {
        if (firstLine.includes(kw)) score += 0.5;
    });

    return score > 1 ? 1 : score;
}

/**
 * Self-Healing Auditor
 */
async function preFlightAudit(baseDir) {
  const dirs = ['memory/decisions', 'memory/mistakes', 'memory/optimizations', 'memory/patterns', 'compressed', 'core', 'intelligence', 'src'];
  for (const dir of dirs) {
      try { await fs.mkdir(path.join(baseDir, dir), { recursive: true }); } catch (err) {}
  }
}
