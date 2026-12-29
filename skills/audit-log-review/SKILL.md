---
name: audit-log-review
version: 0.1.0
description: Decyzje według obszaru i okresu
---
# audit-log-review

## Wejście

Zanonimizowane decyzje ASQO.

## Zadanie

Zestaw liczby odmów i zatrzymań według obszaru.

## Wynik

Podsumowanie z okresem obserwacji i lukami w danych.

## Ograniczenia

Tylko przekazane dane. Bez działań zewnętrznych. Oznacz braki i nie uzupełniaj ich domysłami.

## Pilot lokalny 0.1.0

Decyzje według obszaru i okresu. Wejściem jest obiekt JSON według przykładu. Wynikiem jest tekst do przeglądu. Brak połączeń z siecią, zapisu i dostępu do urządzeń. Podawaj wyłącznie zanonimizowane dane. Daty w formacie RRRR-MM-DD.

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

Test z katalogu skilla — `node --test skill.test.mjs`.

Z katalogu repozytorium uruchom przykład poleceniem `node pilot.mjs audit-log-review`. Własne dane przekaż jako ostatni argument, np. `node pilot.mjs audit-log-review dane.json`. Uruchamiaj wyłącznie sprawdzony kod z tej gałęzi.
