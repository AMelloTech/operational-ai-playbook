# Operational AI Playbook

An operational AI playbook for postgraduate coursework. This repository is the deliverable itself: its contents and organization matter, and the final submission must include this public GitHub repository link.

## Course delivery rules

### Method and scope

- Every prompt in the playbook must be reusable and parameterized. Make variable inputs explicit (for example, a snapshot, alert, artifacts, or provider) so a teammate can reuse the same prompt by replacing its inputs.
- Use meta-prompting as the recommended way to create prompts: direct an AI model to generate and refine the prompt. The meta-prompt is a working technique and does not need to be submitted; the final parameterized prompt is the library artifact.
- Keep this challenge within the supplied-data workflow: provide the scenario data directly in the prompt, such as in a chat, playground, or API request, with examples pasted into the input. This challenge does not use coding agents or external tools; those belong to the later agents module.

### Checkpoints 01–06: prompt deliverables

Each checkpoint that produces a prompt must document these three fields:

1. **Parameterized prompt** — the final reusable prompt, with input parameters clearly identified.
2. **Execution** — the model used (for example, GPT-4o, Claude Sonnet 4, Gemini 2.5 Pro, or Llama 3 via Ollama), why it fits the task, and the actual output from a run using the example parameter values.
3. **Curation** — briefly state the technique or framework used, why it was chosen, and what was refined before the prompt worked well.

Show the iteration path when an initial prompt is weak: record what was refined and how the result improved. This supports the verification and refinement work in Checkpoints 06 and 09.

### Checkpoints 07–10: infrastructure and design

These checkpoints have their own deliverables, specified in each checkpoint: repository structure, promptfoo files, evaluation rubric, and pipeline. Follow the specific requirements for each checkpoint.

Checkpoint 10 is intentionally open-ended, and more than one answer can be defensible. Document the decision, compare the alternatives, explain what was ruled out and why, and make the reasoning visible rather than aiming for a single prescribed answer.

### Model, cost, and privacy

- Use at least two distinct providers across the challenge (for example, OpenAI, Anthropic, Google, or Meta through Ollama).
- Justify each model choice against cost per token, latency, quality, and privacy.
- Watch token and context use, especially in Checkpoints 08–10, which make multiple model calls. Consider the token impact of model and prompt choices.
- Scenario data is fictional, but may include details that would be sensitive in real environments, such as internal hostnames, tenant names, and identifiers. Where a checkpoint asks, state what you would sanitize before sending data to an external model. Treating sensitive data is part of the work.

## Submission

Submit the link to this public GitHub repository as the final delivery.
