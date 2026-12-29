---
name: device-baseline
version: 0.1.0
description: Compare two authorized snapshots of device settings
---
# Compare two authorized snapshots of device settings

Provide one approved device snapshot pair. Include only generic setting labels and non-sensitive state labels. Missing readings remain unknown. The report flags differences for review.

## Local processing

Use only approved, anonymized input. Omit personal details, credentials, device identifiers, and raw logs. The skill returns text without connecting to a network, storing data, or accessing devices.

## Synthetic example

```json
{
  "approved": true,
  "settings": [
    {
      "name": "USB",
      "before": "off",
      "after": "on"
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory. From the repository root, run `node pilot.mjs device-baseline` for the synthetic example. To use an approved, sanitized input file, run `node pilot.mjs device-baseline input.json`.
