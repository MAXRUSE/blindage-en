# Integrations

These files let you run Blindage with a single sentence in other tools. They assume the kit is copied into `.blindage/` at the root of your project (see the main README).

| Tool | File | Where to copy it | How to run |
|---|---|---|---|
| Cursor | `cursor/blindage.mdc` | `.cursor/rules/blindage.mdc` | "Harden my project" in Agent chat |
| GitHub Copilot (VS Code) | `copilot/blindage.prompt.md` | `.github/prompts/blindage.prompt.md` | type `/blindage` in Copilot Chat (Agent mode) |
| Codex, Gemini CLI, Jules, Cursor… | `AGENTS.md` | add the block to your project's `AGENTS.md` | "Harden my project" |
| Claude Code | — | nothing to copy: install the plugin | `/blindage` |
