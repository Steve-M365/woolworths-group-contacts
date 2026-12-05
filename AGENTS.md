# AGENTS.md — Agent Usage Guide

## Skill
This repository includes a formal OpenCode skill definition: `SKILL.md`. Load it when this repository is in context. It encodes routing, guardrails, cybersec enhancements, and data-integrity rules.

## Authoritative files
`contacts.json`, `channels.json`, `INCIDENT-TIMELINE.md`, `CLAIMS-REGISTER.md`, `OBLIGATIONS-MAP.md`, `ESCALATION-PATHS.md`, `THIRD-PARTY-RISK-QUESTIONNAIRE.md`, and the two email templates.

## Routing

| Intent | File | To | Cc |
|---|---|---|---|
| Everyday Rewards member breach enquiry | `breach-notification-email-template.md` | `privacy@woolworths.com.au` | none |
| Shareholder governance enquiry | `shareholder-governance-email-template.md` | `companysecretariat@woolworths.com.au` | `analysts@woolworths.com.au` |
| Security vulnerability | free-form | `vulnerabilitydisclosure@woolworths.com.au` | none |
| Phishing or scam report | free-form | `hoax@woolworths.com.au` | none |
| Whistleblower / protected disclosure | free-form | `WPOfficer@Woolworths.com.au` | none |

## Required placeholders
Never send with unfilled placeholders. Member: `[Your full name]`, `[last 4 digits]`, `[Your phone number]`. Shareholder: `[Your full name]`, `[HIN / SRN — optional]`, `[Your email address]`, `[Your phone number]`.

## Guardrails
1. Human approval is required before any email is sent. Show recipient, subject and body.
2. Never guess or derive individual executive emails. All are 'Not published'.
3. Make no allegation. Use `CLAIMS-REGISTER.md` status wording (confirmed, company statement, unknown, not determined). Do not state that Woolworths breached any law.
4. Cite the sources in `contacts.json` and `INCIDENT-TIMELINE.md`, and state the `last_updated` date.
5. Never commit personal phone numbers, card numbers, HIN/SRN, leaked data or private correspondence.
6. Do not use this repository to contact executives directly. Use the official channels.
7. Check confidence grades. Grade A = official page/ASX; B = reputable media; C = LinkedIn only. State the grade when quoting facts.
8. Verify before relying. Leadership pages and processes can lag. Re-check `contacts.json` and `channels.json` for updates before acting.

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
