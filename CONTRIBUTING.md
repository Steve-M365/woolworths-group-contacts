# Contributing

Thank you for helping keep this repo accurate and useful for Everyday Rewards members, shareholders, and organisations assessing third-party risk.

## What you can contribute

- Corrected titles, appointment dates, or contact routes for executives
- New official source URLs (leadership pages, ASX announcements, press releases)
- Broken link reports
- Scam alert patterns
- FAQ additions based on community questions
- Translations or accessibility improvements

## What not to submit

- Private personal data: home addresses, mobile numbers, private email addresses
- Leaked data from the breach
- Guessed or derived individual executive email addresses
- Unverified claims or allegations

## How to submit

1. **Open a GitHub issue** using the [Report an error template](https://github.com/Steve-M365/woolworths-group-contacts/issues/new?template=report-an-error.md).
2. **Provide a public source URL** and the date you accessed it.
3. **State the confidence grade**: A (official page/ASX), B (reputable media), or C (LinkedIn only).
4. **Keep it factual**: use `CLAIMS-REGISTER.md` status wording — confirmed, company statement, unknown, not determined.

## Source priority

1. Woolworths Group official pages and ASX announcements
2. Regulators (OAIC, ASX, ASIC)
3. Reputable media (AFR, SMH, The Australian, ABC, iTnews)
4. LinkedIn (self-reported)
5. Third-party directories (not used for published facts)

## Data integrity

- `contacts.json` must pass the JSON schema in `schemas/contacts.schema.json`.
- All `email` and `email_status` fields must be `"Not published"`.
- Every contact must have ≥1 source URL.
- `channels.json` `last_updated` must be a date in ISO format.
- Do not add private personal data, home addresses, mobile numbers, or unverified individual emails.

## Corrections from Woolworths Group

Woolworths Group is invited to submit corrections or additional context via a GitHub issue. Verified corrections will be applied and logged in `CHANGELOG.md`.

## Licence

By contributing you agree your contribution is licensed under the MIT Licence.

---

## Developer / maintainer notes

### Running validation locally

```bash
# Validate JSON
python3 -c "import json; json.load(open('contacts.json')); json.load(open('channels.json')); json.load(open('schemas/contacts.schema.json'))"

# Reject personal email addresses in contacts.json
python3 - <<'PY'
import json
for p in json.load(open('contacts.json')):
    assert p['email'] == 'Not published', p['name']
PY

# Validate against schema (requires jsonschema)
python3 - <<'PY'
import json, jsonschema
schema = json.load(open('schemas/contacts.schema.json'))
data = json.load(open('contacts.json'))
jsonschema.validate(data, schema)
print('Schema validation: OK')
PY
```

### CI workflow

`.github/workflows/validate.yml` runs on push and pull request:
1. JSON syntax validation
2. Email constraint check
3. Link checking via `lycheeverse/lychee-action@v2`

### Adding a new executive to contacts.json

1. Add a new entry with all required fields (`name`, `title`, `division`, `email`, `email_status`, `linkedin`, `public_contact_route`, `sources`).
2. Ensure `email` and `email_status` are `"Not published"`.
3. Add at least one source URL.
4. Update `README.md` leadership table.
5. Update `llms.txt` count.
6. Update `METHODOLOGY.md` confidence table.
7. Add a dated entry to `CHANGELOG.md`.
8. Verify JSON schema passes.

### Stale data workflow

If a contact route bounces or a leadership page disagrees with `contacts.json`:
1. Re-fetch the official Woolworths Group leadership page and individual bio page.
2. Re-check ASX announcements and recent earnings call transcripts.
3. Re-check LinkedIn public profile for the executive.
4. If still stale, open a GitHub issue and mark the record as disputed in `METHODOLOGY.md`.
