# LabOpsBench

Valen benchmark that gives an AI agent a simulated automated wet-lab workcell (robotic arm on a rail, plate hotel, dispensers, incubator, plate readers) for a shift across 28 tasks on different workcell setups; work exceeds capacity and plates and machines run on deadlines, so the agent schedules runs, recovers from faults and files a shift report graded for false claims. Instrument classes follow PyLabRobot.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Bio LLM agents & copilots, Cloud labs & wet-lab services)
- Website: https://valenlabs.com/labopsbench
- License: No license stated (No license stated; 4 of 28 tasks (a1, b9, c1, c7) public on Harbor Hub, 24 held out) — Unknown
- License source: https://hub.harborframework.com/orgs/valenlabs/datasets/labopsbench
- Pricing: Research release
- Tags: benchmark, agents, lab-automation, llm-evaluation
- Released: 2026-12-03
- Last checked: 2026-12-04

## Specs

- size: 28 tasks (4 public, 24 held out); 3 attempts per model per task
- modality: Simulated lab workcell (robotic arm, plate hotel, dispensers, incubator, plate readers) driven via PyLabRobot-style instrument APIs
- metric: 0-100 per task: 0 = simple scripted policy, 20 = authors' baseline, 100 = proven upper bound on net value; spoiled plates reported as valid cost double
- results: GPT-6.2 Astra (Codex CLI) 46.0, Claude Fable 5.2 (Claude Code) 44.9, Gemini 4 Neon 35.7, Claude Opus 5.5 35.6, GPT-6.2 Sol 34.5
- access: harbor run -d valenlabs/labopsbench (4 sample tasks); leaderboard and traces at valenlabs.com/labopsbench

---
HTML page: https://toolome.bio/tools/labopsbench/
JSON: https://toolome.bio/api/tools/labopsbench.json
All tools: https://toolome.bio/api/tools.json
