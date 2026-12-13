<!-- Blindage: copy this block into the AGENTS.md at the root of your project (create it if it doesn't exist).
     AGENTS.md is read by many coding agents (Codex, Cursor, Copilot, Jules, Gemini CLI…). -->

## Security and compliance audit (Blindage)

When you are asked to secure, audit, "harden" or make this project compliant:

1. Read `.blindage/SKILL.md` and apply its process in full.
2. Read each module in `.blindage/modules/` when you get to it.
3. Write the report in `BLINDAGE-REPORT.md` from `.blindage/templates/audit-report.md`.

Permanent rules for this project:
- No secret in the code or in the logs; secrets go through server environment variables.
- Every input is validated server-side; every private route checks the user server-side.
- No paid access without server-side payment verification.
- No non-essential tracker before the user's consent.
- Ask before any irreversible action (git history, data deletion, deployment).
