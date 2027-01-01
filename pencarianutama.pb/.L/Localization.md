# Localization

Localization Settings menu for `planetbintang`. The page is self-contained: HTML, CSS, and JavaScript are all in `Localization.html`.

## Menu sections

The navigation follows the supplied reference image:

1. Languages
2. Regions
3. Timezones
4. Currency
5. Date Format
6. Translations
7. RTL Support
8. Locale Files
9. Plurals
10. Number Format
11. Address Format
12. Phone Format

## Features

- Set the default language, supported languages, region, timezone, currency, date pattern, and number locale.
- Add or remove supported languages and translation keys.
- Edit English, Indonesian, and Spanish sample translations inline.
- Import translation dictionaries from JSON or CSV.
- Export translation rows as JSON/CSV and download per-language locale JSON files.
- Preview timezone, currency, date, number, plural, and international phone formatting.
- Toggle right-to-left layout.
- Save settings, languages, and translation strings in browser `localStorage`.

## Integration

Place both files in the repository folder:

```text
planetbintang/
└── .L/
    ├── Localization.html
    └── Localization.md
```

Open or link the menu using a relative path from a sibling page:

```html
<a href="./Localization.html">Localization</a>
```

From another page in the same `.L` folder, the path is `./Localization.html`. From a page one directory above `.L`, use `./.L/Localization.html`.

No external libraries, build step, or server API are required. Settings are stored per browser. The Save button does not write to a remote database; connect the save handler to your application API if server-side persistence is required.

## Import format

JSON object keyed by translation key:

```json
{
  "welcome_message": {
    "en": "Welcome",
    "id": "Selamat datang",
    "es": "Bienvenido"
  }
}
```

Or an array of objects with a `key` field. CSV imports expect a header row such as `key,en,id,es`.

## Notes

- The starter translation table contains example strings and can be replaced with the application's actual copy.
- Browser locale APIs (`Intl`) provide the live formatting previews.
- Language additions create the language column in the data model; add or import translations to populate it.
