---
name: security-event-monitor
version: 0.1.0
description: Compare authorized alerts with local decisions.
---
# security-event-monitor

Compare authorized alerts with local decisions. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Compare authorized alerts with ASQO decisions using the same anonymous trace value. Events with the same id are duplicates. Use account, device, or agent as the event kind and critical, high, medium, low, or unknown as severity. Omit account details, device addresses, and raw logs. Correlation requires a matching trace.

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
  ],
  "decisions": [
    {
      "trace": "x",
      "decision": "DENY"
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.
