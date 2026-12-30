---
name: audit-log-review
version: 0.1.0
description: Summarize access decisions by area and date range
---
# Summarize access decisions by area and date range

Use anonymized ASQO decisions and dates in YYYY-MM-DD format. The report counts DENY and STOP decisions for each area within the specified period. The source determines completeness.

## Local processing

Use only approved, anonymized input. Omit personal details, credentials, device identifiers, and raw logs. The skill returns text without connecting to a network, storing data, or accessing devices.

## Synthetic example

```json
{
  "from": "2026-01-05",
  "to": "2026-01-12",
  "entries": [
    {
      "date": "2026-01-05",
      "area": "vault",
      "decision": "DENY"
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory. From the repository root, run `node pilot.mjs audit-log-review` for the synthetic example. To use an approved, sanitized input file, run `node pilot.mjs audit-log-review input.json`.
