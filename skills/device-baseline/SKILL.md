---
name: device-baseline
version: 0.1.0
description: Porównanie zatwierdzonych ustawień jednego urządzenia
---
# device-baseline

## Wejście

Dwa zatwierdzone zestawienia ustawień urządzenia.

## Zadanie

Porównaj stan tych samych ustawień bez zmieniania konfiguracji.

## Wynik

Lista zmian wymagających sprawdzenia.

## Ograniczenia

Tylko przekazane dane. Bez działań zewnętrznych. Oznacz braki i nie uzupełniaj ich domysłami.

## Pilot lokalny 0.1.0

Porównanie zatwierdzonych ustawień jednego urządzenia. Wejściem jest obiekt JSON według przykładu. Wynikiem jest tekst do przeglądu. Brak połączeń z siecią, zapisu i dostępu do urządzeń. Podawaj wyłącznie zanonimizowane dane. Daty w formacie RRRR-MM-DD.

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

Test z katalogu skilla — `node --test skill.test.mjs`.

Z katalogu repozytorium uruchom przykład poleceniem `node pilot.mjs device-baseline`. Własne dane przekaż jako ostatni argument, np. `node pilot.mjs device-baseline dane.json`. Uruchamiaj wyłącznie sprawdzony kod z tej gałęzi.
