# Agent Lifecycle (Adaptive Orchestration)

This workflow defines the initialization, task execution, and post-task memory flow for any Branch agent based on **Adaptive Thinking Modes**.

## 1. INIT Phase (Orchestration)
- **Identify Task**: Map the complexity (1-10) of the user request.
- **Route to Mode**:
    - **1-3 (LOW)**: Skip heavy analysis.
    - **4-7 (MEDIUM)**: Run standard pipeline.
    - **8-10 (HIGH)**: Run deep-brain analysis + load detailed intelligence files.
- **Load Context**: Always load `compressed/ultra_context.md`.

## 2. TASK Phase (Adaptive Execution)
- **MODE LOW**: Direct implementation.
- **MODE MEDIUM**: Thinking -> Critic -> Execution -> Evaluation.
- **MODE HIGH**: Multi-Perspective (CEO/CTO/Investor/Critic) -> Decision Matrix -> High-Fidelity Execution.

## 3. POST-TASK Phase
- **Memory Storage**: Structured memory saved to `/memory/`.
- **Memory Compression**: Distill outcomes into `compressed/ultra_context.md`.
