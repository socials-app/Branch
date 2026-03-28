#!/usr/bin/env node

import { Command } from 'commander';
import { runLifecycleV101 } from '../src/branch-v101.js';
import { compressMemoryV100 } from '../src/compression.js';
import { saveMemory } from '../src/memory.js';
import readline from 'readline';

const program = new Command();

program
  .name('branch')
  .description('Branch Engine V101 - The Semantic Fragment Engine')
  .version('101.0.0');

/**
 * V101 CORE: Semantic Intelligence & Selective Injection
 */
program
  .command('execute-task')
  .description('Semantic Thinking Lifecycle (Masking, Fragment Injection, Auto-Ranking).')
  .argument('<task>', 'Task description')
  .option('-m, --mode <mode>', 'Mode (low/medium/high)', 'medium')
  .option('-t, --type <type>', 'Type (architecture/strategy/code)', 'architecture')
  .option('-c, --complexity <complexity>', 'Scale (1-10)', 5)
  .action(async (task, options) => {
      await runLifecycleV101(task, options.type, parseInt(options.complexity), options.mode);
  });

/**
 * V101 AUTOMATION: Auto-Capture Observation
 */
program
  .command('observe')
  .description('Observe standard input for [DECISION] markers and auto-save memories.')
  .action(() => {
    console.log('--- [Branch V101] OBSERVATION MODE ACTIVE ---');
    console.log('[LISTEN] Scanning stdin for decisions... (Ctrl+C to exit)');
    
    const rl = readline.createInterface({
      input: process.stdin,
      terminal: false
    });

    rl.on('line', async (line) => {
      if (line.includes('[DECISION]')) {
          const decision = line.split('[DECISION]')[1].trim();
          const title = `observed_decision_${Date.now()}`;
          console.log(`[CAPTURE] Detected Decision: ${decision}`);
          await saveMemory('decisions', title, `[OBSERVED]\n${decision}`);
          await compressMemoryV100();
      }
    });
  });

/**
 * UTILITIES
 */
program
  .command('compress-memory')
  .description('Force State Reconciliation.')
  .action(async () => {
    await compressMemoryV100();
  });

program
  .command('save-memory')
  .description('Capture memory manually.')
  .argument('<folder>', 'decisions/mistakes/optimizations')
  .argument('<title>', 'Entry name')
  .argument('<content>', 'Memory detail')
  .action(async (folder, title, content) => {
    await saveMemory(folder, title, content);
  });

program.parse(process.argv);
