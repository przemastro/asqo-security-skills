---
name: threat-intelligence
version: 0.1.0
description: Filter advisories for selected products.
---
# threat-intelligence

Filter advisories for selected products. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Compare public product names with vendor or CERT Polska advisories. An authorized provider verifies sources and assigns consistent aliases to duplicate advisories. Use only a public service domain. Allowed severity values are critical, high, medium, low, and unknown. The skill does not inspect devices, verify versions, or assess software vulnerabilities.

## Synthetic example

```json
{
  "own": true,
  "checkedAt": "2026-12-29",
  "status": "ok",
  "products": [
    "Demo Editor"
  ],
  "advisories": [
    {
      "id": "D-01",
      "source": "example.org",
      "product": "Demo Editor",
      "severity": "high",
      "published": "2026-12-28"
    },
    {
      "id": "D-02",
      "source": "example.org",
      "product": "Other Product",
      "severity": "critical",
      "published": "2026-12-28"
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.
