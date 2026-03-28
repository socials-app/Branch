import fs from 'fs/promises';
import path from 'path';

/**
 * Saves a structured memory entry.
 * @param {'decisions' | 'mistakes' | 'optimizations'} folder 
 * @param {string} title 
 * @param {string} content 
 * @returns {Promise<string>}
 */
export async function saveMemory(folder, title, content) {
  const baseDir = process.cwd();
  const memoryDir = path.join(baseDir, 'memory', folder);
  const filePath = path.join(memoryDir, `${title.toLowerCase().replace(/\s+/g, '_')}.md`);

  const memoryEntry = `# ${title}\n\n${content}\n\nDate: ${new Date().toISOString()}\n`;

  try {
    await fs.mkdir(memoryDir, { recursive: true });
    await fs.writeFile(filePath, memoryEntry, 'utf8');
    console.log(`[MemorySystem] Saved entry: [${folder}/${title}]`);
    return filePath;
  } catch (err) {
    console.error(`[MemorySystem] Error saving memory: ${err.message}`);
    throw err;
  }
}
