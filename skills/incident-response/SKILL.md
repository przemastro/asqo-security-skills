---
name: incident-response
version: 0.1.0
description: Prepare a defensive response checklist for review.
---
# incident-response

Prepare a defensive response checklist for review. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Group authorized alerts into proposals for individual review. The skill cannot execute commands. Use account, device, or agent as the event kind. Severity accepts critical, high, medium, low, or unknown. Source status accepts ok, partial, or error. Alert numbers reflect the original order of unique events before sorting.

## Synthetic example

```json
{
  "own": true,
  "checkedAt": "2026-12-29",
  "status": "ok",
  "alerts": [
    {
      "id": "a",
      "kind": "account",
      "severity": "high",
      "trace": "x"
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.
