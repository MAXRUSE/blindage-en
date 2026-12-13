# AGENTS.md — for agents working on this repository

This repository is **Blindage**: a kit of instructions (Markdown) and code examples that an AI applies to another project to audit and fix it.

> Want to **apply** Blindage to a project? Read `skills/blindage/SKILL.md`. This file is only for changing the kit itself.

## Structure

- `skills/blindage/` — the full kit (this is the folder copied to users): `SKILL.md`, `CHECKLIST.md`, `modules/`, `templates/`, `examples/`, `integrations/`.
- `.claude-plugin/` — Claude Code plugin and marketplace manifests.
- `README.md` — documentation.
- French version: the `blindage-fr` repository (https://github.com/max656128-star/blindage-fr). Both repositories must stay identical, point by point: every change here must be carried over there, translated.

## Rules

- Everything the kit needs must stay **inside** `skills/blindage/` (the plugin and `degit` only copy this folder).
- Relative paths between kit files: relative to `skills/blindage/`.
- No secret, no personal data, no real identifier in the examples.
- Every new check goes into the module **and** into `CHECKLIST.md`, and updates the README counters.
- Check the JSON files (`.claude-plugin/*.json`) and the syntax of the JavaScript examples (`node --check`) before proposing a change.
