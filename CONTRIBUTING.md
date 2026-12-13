# Contributing to Blindage

Thank you! Blindage is only useful if it is **accurate**. A wrong or invented check does more harm than good.

## The 4 rules of a good check

1. **Concrete**: it says what to look for (files, patterns) and how to fix it.
2. **Verifiable**: you can prove it's fixed (a command, a test, an expected result).
3. **Sourced**: for a legal rule or a provider setting, put the link to the official source in your pull request description (CNIL, Légifrance, Stripe, Cloudflare, OWASP documentation…).
4. **Risk-free**: never a destructive command without asking for confirmation in the text.

## Where to edit

| You want to… | File |
|---|---|
| add or fix a check | `skills/blindage/modules/0X-….md` **and** `skills/blindage/CHECKLIST.md` |
| change the audit process | `skills/blindage/SKILL.md` |
| improve the report | `skills/blindage/templates/audit-report.md` |
| add a code example | `skills/blindage/examples/` (no dependencies if possible, with a README) |
| add an integration (other AI) | `skills/blindage/integrations/` |
| the French version | the [blindage-fr](https://github.com/max656128-star/blindage-fr) repository: every change must be made in both repositories |

If you change the number of checks, update the README counters (badge and table).

## Style

- Short sentences, friendly tone, simple vocabulary.
- A module can be read in under 10 minutes.
- No secret, no personal data, no real identifier (key, `price_…`, email) in the examples: use obvious dummy values (`price_REPLACE_ME`, `example.com`).

## Pull request

1. One pull request = one topic.
2. Explain the real problem your change prevents.
3. Test your change: run Blindage on a small project and check that the AI understands the instruction.
