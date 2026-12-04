# AGENTS.md — Agent Usage Guide

## Authoritative files
`contacts.json`, `channels.json`, `INCIDENT-TIMELINE.md`, `CLAIMS-REGISTER.md`, `OBLIGATIONS-MAP.md`, `ESCALATION-PATHS.md`, `THIRD-PARTY-RISK-QUESTIONNAIRE.md`, and the two email templates.

## Routing

| Intent | File | To | Cc |
|---|---|---|---|
| Everyday Rewards member breach enquiry | `breach-notification-email-template.md` | `privacy@woolworths.com.au` | none |
| Shareholder governance enquiry | `shareholder-governance-email-template.md` | `companysecretariat@woolworths.com.au` | `analysts@woolworths.com.au` |
| Security vulnerability | free-form | `vulnerabilitydisclosure@woolworths.com.au` | none |
| Phishing or scam report | free-form | `hoax@woolworths.com.au` | none |

## Required placeholders
Never send with unfilled placeholders. Member: `[Your full name]`, `[last 4 digits]`, `[Your phone number]`. Shareholder: `[Your full name]`, `[HIN / SRN — optional]`, `[Your email address]`, `[Your phone number]`.

## Guardrails
1. Human approval is required before any email is sent. Show recipient, subject and body.
2. Never guess or derive individual executive emails. All are 'Not published'.
3. Make no allegation. Use `CLAIMS-REGISTER.md` status wording (confirmed, company statement, unknown, not determined). Do not state that Woolworths breached any law.
4. Cite the sources in `contacts.json` and `INCIDENT-TIMELINE.md`, and state the `last_updated` date.
5. Never commit personal phone numbers, card numbers, HIN/SRN, leaked data or private correspondence.
6. Do not use this repository to contact executives directly. Use the official channels.
