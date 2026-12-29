# ASQO · Security

These pilots run locally on authorized input. The Hub verifies the exact revision and sample output before approval. A repository update alone grants no permission. Never commit personal reports or credentials.

## Skills

- [audit-log-review](skills/audit-log-review/SKILL.md) · 0.1.0
- [device-baseline](skills/device-baseline/SKILL.md) · 0.1.0
- [incident-response](skills/incident-response/SKILL.md) · 0.1.0
- [security-event-monitor](skills/security-event-monitor/SKILL.md) · 0.1.0
- [threat-intelligence](skills/threat-intelligence/SKILL.md) · 0.1.0

Run `node --test` for the synthetic test suite. For JSON pilots use `node pilot.mjs <skill-id>` to run a sample. The networking and input adapters live outside the isolated skill runtime.
