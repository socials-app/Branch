import fs from 'fs/promises';
import path from 'path';

/**
 * V100 Atomic State Synthesis
 * Reconstructs the authoritative state via Patching.
 */
export async function compressMemoryV100() {
  const baseDir = process.cwd();
  const memoryDir = path.join(baseDir, 'memory');
  const summaryPath = path.join(baseDir, 'compressed', 'system_summary.md');
  const ultraPath = path.join(baseDir, 'compressed', 'ultra_context.md');
  const indexPath = path.join(baseDir, 'compressed', 'archive_index.json');

  const folders = ['decisions', 'mistakes', 'optimizations'];
  let distilledInsights = '';
  let archiveIndex = JSON.parse(await fs.readFile(indexPath, 'utf8'));

  for (const folder of folders) {
    const dirPath = path.join(memoryDir, folder);
    try {
      const files = await fs.readdir(dirPath);
      for (const file of files) {
        if (file.endsWith('.md')) {
            const content = await fs.readFile(path.join(dirPath, file), 'utf8');
            const topic = extractMarker(content, 'TOPIC');
            const decision = extractMarker(content, 'DECISION');
            
            if (topic && decision) {
                await patchAtomicState(topic, decision, file, summaryPath);
            }

            // Keyword Indexing for V100 Kernel
            const keywords = file.toLowerCase().replace(/_/g, ' ').split(' ');
            keywords.forEach(kw => {
                if (kw.length > 4) {
                    if (!archiveIndex[kw]) archiveIndex[kw] = [];
                    if (!archiveIndex[kw].includes(file)) archiveIndex[kw].push(file);
                }
            });

            distilledInsights += `### [${folder.toUpperCase()}] ${file}\n${content.substring(0, 150)}...\n\n`;
        }
      }
    } catch (err) {}
  }

  // Final working memory update
  await fs.writeFile(ultraPath, `# 🧠 WORKING MEMORY\n\n${distilledInsights}`, 'utf8');
  await fs.writeFile(indexPath, JSON.stringify(archiveIndex, null, 2), 'utf8');

  console.log(`[CompressionV100] Atomic synthesis and indexing complete.`);
}

/**
 * Atomic Patching: Replaces the entire block for a given topic.
 */
async function patchAtomicState(topic, decision, file, summaryPath) {
    let summary = await fs.readFile(summaryPath, 'utf8');
    const topicHeader = `## [${topic.toUpperCase()}]`;
    const newBlock = `${topicHeader}\n- **Current**: ${decision.trim()}\n- **Ref**: ${file}\n- **Status**: ACTIVE\n\n`;

    const sections = summary.split(/^## \[/m);
    const existingIndex = sections.findIndex(s => s.startsWith(`${topic.toUpperCase()}]`));

    if (existingIndex !== -1) {
        // Atomic Replacement
        sections[existingIndex] = newBlock.replace('## [', '');
        summary = sections.join('## [');
    } else {
        // Appending new atomic block
        summary += newBlock;
    }

    await fs.writeFile(summaryPath, summary, 'utf8');
}

function extractMarker(content, marker) {
    const regex = new RegExp(`\\[${marker}:?\\s?([^\\]]+)\\]`, 'i');
    const match = content.match(regex);
    return match ? match[1].trim() : null;
}
