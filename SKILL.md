# Woolworths Cyber Incident Responder

Use when responding to the Woolworths Group (ASX: WOW) December 2026 customer database cyber security incident — for Everyday Rewards members, shareholders, suppliers, or organisations assessing third-party risk.

## Triggers
- "breach notification", "privacy enquiry", "OAIC complaint", "identity protection"
- "shareholder governance", "ASX disclosure", "AGM question"
- "third-party risk", "supplier questionnaire", "fourth party", "sub-processor"
- "executive contact", "escalation path", "who do I contact"
- "Woolworths hack", "Everyday Rewards breach", "14 million records"
- "dark web monitoring", "credit ban", "IDCARE", "SIM swap"

## Authoritative files (read in this order)
1. `AGENTS.md` — agent usage guide, routing, guardrails
2. `contacts.json` — structured leadership directory (schema: `schemas/contacts.schema.json`)
3. `channels.json` — official functional mailboxes, phones, portals
4. `ESCALATION-PATHS.md` — who to contact, and when
5. `breach-notification-email-template.md` — member individual breach enquiry
6. `shareholder-governance-email-template.md` — shareholder governance enquiry
7. `THIRD-PARTY-RISK-QUESTIONNAIRE.md` — reusable supplier review
8. `INCIDENT-TIMELINE.md` — dated, sourced events
9. `CLAIMS-REGISTER.md` — established vs claimed vs unknown
10. `OBLIGATIONS-MAP.md` — Privacy Act, NDB scheme, ASX duties
11. `METHODOLOGY.md` — sources, confidence grades, limits
12. `PARTNER-BRIEF.md` — one-page executive summary + 72-hour checklist

## Routing rules
| Who you are | Template | To | Cc |
|---|---|---|---|
| Everyday Rewards member | `breach-notification-email-template.md` | `privacy@woolworths.com.au` | none |
| Shareholder | `shareholder-governance-email-template.md` | `companysecretariat@woolworths.com.au` | `analysts@woolworths.com.au` |
| Security researcher | free-form | `vulnerabilitydisclosure@woolworths.com.au` | none |
| Phishing/scam report | free-form | `hoax@woolworths.com.au` | none |
| Supplier/partner | free-form / questionnaire | Relationship owner | — |
| Whistleblower | free-form | `WPOfficer@Woolworths.com.au` | none |

## Required placeholders (never send unfilled)
- Member: `[Your full name]`, `[last 4 digits]`, `[Your phone number]`
- Shareholder: `[Your full name]`, `[HIN / SRN — optional]`, `[Your email address]`, `[Your phone number]`

## Hard guardrails
1. **Human approval required** before any email is sent. Show recipient, subject, and body.
2. **Never guess or derive individual executive emails.** All are `Not published` in `contacts.json`.
3. **Make no allegation.** Use `CLAIMS-REGISTER.md` status wording: confirmed, company statement, unknown, not determined. Do not state that Woolworths breached any law.
4. **Cite sources** from `contacts.json` and `INCIDENT-TIMELINE.md`, and state `last_updated`.
5. **Never commit personal data**: phone numbers, card numbers, HIN/SRN, leaked data, private correspondence.
6. **Do not contact executives directly.** Use the official channels in `channels.json`.
7. **Check confidence grades.** Grade A = official page/ASX; B = reputable media; C = LinkedIn only. State the grade when quoting facts.
8. **Verify before relying.** Leadership pages and processes can lag. Re-check `contacts.json` and `channels.json` for updates before acting.

## Cybersec/privacy enhancements
When asked to strengthen templates for cybersec/privacy professionals, add:
- Encryption at rest: "Was the database encrypted at rest, and was it accessed in encrypted form?"
- MFA / privileged access: "Were privileged database accounts protected by MFA?"
- EDR / SIEM / SOC: "What detection tools were in place, and what alerts fired?"
- Network segmentation: "Was the affected database isolated by network segmentation?"
- Independent assurance: "When was the last penetration test or security audit?"
- ISO 27001 / SOC 2: "What attestations exist, and when were they last renewed?"
- Data minimisation: "Could fields like DOB/address have been minimised?"
- SBOM / supply chain: "Is there a software bill of materials for the affected environment?"

## Data integrity rules
- `contacts.json` schema is enforced by `.github/workflows/validate.yml`.
- All `email` and `email_status` fields must be `"Not published"`.
- Every contact must have ≥1 source URL.
- `channels.json` `last_updated` must be a date in ISO format.
- Do not add private personal data, home addresses, mobile numbers, or unverified individual emails.

## Escalation order for stale data
If a contact route bounces or a leadership page disagrees with `contacts.json`:
1. Re-fetch the official Woolworths Group leadership page and the individual bio page.
2. Re-check ASX announcements and recent earnings call transcripts.
3. Re-check LinkedIn public profile for the executive.
4. If still stale, open a GitHub issue using `.github/ISSUE_TEMPLATE/report-an-error.md` and mark the record as disputed in `METHODOLOGY.md`.

## Example prompts this skill supports
- "Draft a breach notification email for an Everyday Rewards member"
- "What is the correct email for a shareholder governance enquiry?"
- "Add cybersec-specific questions to the breach template"
- "Who is the current CISO at Woolworths Group?"
- "Build a third-party risk questionnaire for Woolworths suppliers"
- "What are the official contact channels for privacy, media, and investor relations?"
- "Summarise the incident timeline and what is still unknown"
