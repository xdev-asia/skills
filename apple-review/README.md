# apple-review — xDev Agent Skill

Version 1.7.2 · research baseline 2026-11-28, App Review Guidelines read in full 2026-12-24. Independent, evidence-driven Apple review readiness and rejection remediation skill. Compatible with agents implementing the [Agent Skills format](https://agentskills.io/specification); installation/discovery depends on host. Written in English to maximize portability, output follows user language.

## Install
Copy this entire `apple-review/` directory into your agent's supported skill directory (for example `.agents/skills/` in a compatible Codex project, or `.claude/skills/` in Claude Code). Consult host docs. No external dependencies for scanner (Python 3.9+). No automatic deployment or account access.

Example invocation: `Use apple-review to audit this iOS/Flutter project for its first public App Store release. Inspect code read-only, verify current Apple requirements, list evidence gaps and produce a prioritized release report.`

Rejection invocation: `Use apple-review to investigate these 4.2/4.3 rejection messages. Compare real competitor workflows, assess the actual release build, propose minimal compliant fixes and draft an English reply. Do not submit anything.`

Optional scanner: `python3 scripts/preflight.py /path/to/project --output /tmp/apple-review.json` from the skill directory. Review every candidate hit manually. Use `--help` for options. Run `python3 -m unittest discover -s scripts -p 'test_*.py'` for scanner tests. Evaluation cases are prompts with expectations; the changelog says when they were last run and scored, and with what limits. A case with `files` (E06) needs the named sample project: copy that folder outside the skill and give the agent the path of the copy, so that it does not see the expectations. The sample has other small differences besides the three planted ones; reporting a true one is not an error.

## Structure
- SKILL.md: activation and workflow
- references/: current-source registry, product/design, guideline risks, release, rejection
- references/guidelines/: one check per App Review Guidelines clause, one file per section
- assets/: audit, reply and submission templates
- scripts/: local read-only candidate scanner and tests
- evals/: behavior regression scenarios

## Limits
Not legal advice or Apple approval. Cannot prove runtime behavior or ASC state from static files. Refresh Apple rules on every audit. No real project or App Store submission was tested by this package.
