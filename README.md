# US English locale tests

Does your importer read `04/03/2026` as April 3? These eleven regression cases cover numeric US dollar amounts, calendar dates, and case-insensitive search.

## Run

With Node.js 22 or later, run this command from the repository root. No dependencies to install.

```sh
node --test locale.test.mjs
```

## Use in your app

Use the functions in [locale.mjs](./locale.mjs) as adapters to your implementation, or load [cases.csv](./cases.csv) in your own language. Read the UTF-8 file with a semicolon delimiter and keep inputs and expected results as strings.

| Operation | Input | Expected |
| --- | --- | --- |
| amount | `1,234.56` | `1234.56` |
| date | `04/03/2026` | `2026-04-03` |
| search | `ILLINOIS` | `illinois` |

Amounts accept an optional minus sign, optional three-digit grouping, and up to two fractional digits. The output has two decimal places. Dates require MM/DD/YYYY. Search keys use NFC normalization and US English lowercasing, preserving accents. ERROR marks a rejected input (RangeError in JavaScript).

To contribute, add a fictional example with a unique ID and explain the bug it catches. Keep each field on one line and omit semicolons inside fields. For Turkish examples, see [Turkish locale tests](https://github.com/burakberber/turkce-veri-testleri).
