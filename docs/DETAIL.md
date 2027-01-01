# pstack skills

Brings pstack into DeepSeek Harness: 60 skills, 22 playbooks and 24 principles under the bundle's own `skills/` directory; nothing is written to `~/.dsh/skills`.

## Getting started

1. **Configure model routes first**: run `/setup-pstack` once to map roles to model routes and a reasoning budget (`~/.agents/pstack-models.md`). Without it every role inherits the session model.
2. **Main entry: `/poteto-mode <task>`**. It picks one of the 22 playbooks (bug fix, refactoring, investigation, feature, performance, eval, PRs, multi-phase plan, prototype, autonomous run, ...) and loads the skills and principles its steps need. State the goal and how done looks; do not list skills.
3. **Unsure which skill fits**: just describe the request. The model calls `pstack_skill_search`, which matches Chinese/English trigger words and returns 1–5 candidates (name, hot/cold, description, path); load only the chosen 1–2. If the tool is unavailable it falls back to `TRIGGERS.md` under `poteto-help`, then `INDEX.md`.
4. **Simple tasks can name a skill directly**: hot skills with `/name` or by description; cold skills with `/name` or as a playbook step.

## Hot skills (16, model-invocable)

`/poteto-mode`, `/poteto-help`, `/setup-pstack`, `/how`, `/why`, `/teach`, `/in-your-own-words`, `/recall`, `/ketchup`, `/unslop`, `/technical-writing`, `/bro`, `/sharpen`, `/show-me-your-work`, `/benchmark-checklist`, `/no-prose`.

The other 44 skills are user-invocable only (`/architect`, `/pstack-reframe`, `/swarm`, `/arena`, `/interrogate`, `/blast-radius`, `/tdd`, ...); they stay out of the standing context and are loaded by name or by playbook steps.

## Settings on this page

- **Check upstream pstack**: read-only comparison against `cursor/plugins/pstack` and `Minus77/dsh-pstack`; changes nothing; falls back to `gh api` when local TLS interception breaks `fetch`.
- **Skill usage stats**: counts every DSH skill load (model `skill` tool or user `/name`), showing totals, per-skill counts and last use; stored in `~/.dsh/pstack-skill-stats.jsonl` (CLI: `node stats.mjs`).

## Limits and data

- Skills are instructions for the model, not enforcement; a standing rule in the project `AGENTS.md` is more reliable.
- Stats exclude cold-skill files read via `read` inside `/poteto-mode` and do not separate model calls from user `/name` calls.
- The plugin does not use the network except the upstream check (button/CLI/GitHub Actions) and does not touch `~/.dsh/skills`; disabling or removing it leaves no skill files behind.
- Some upstream steps are skipped in DSH with `Skipped in DSH: ...` (no named agent presets, no slop tool, no app-driving tool).
