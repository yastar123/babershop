---
name: Jakarta timezone
description: Canonical way to get today's date in WIB (UTC+7) as a YYYY-MM-DD string.
---

## Rule
```ts
function getJakartaToday(): string {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' });
}
```

## Why
`new Date().toISOString().slice(0,10)` returns UTC date, which drifts off by one day for Jakarta (UTC+7) after midnight UTC but before 07:00 WIB. The `sv-SE` locale produces ISO 8601 format (YYYY-MM-DD) directly.

## How to apply
Use everywhere a "today" date must be compared against booking `date` column or shown to the user.
