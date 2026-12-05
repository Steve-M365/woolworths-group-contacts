# Woolworths Group (Australia) — Public Contacts & Accountability Kit

<!-- LAST_UPDATED: 2026-12-05 -->

*Last updated: 5 December 2026. Independent, personal project. Not affiliated with Woolworths Group Limited or with the author's employer.*

Publicly sourced leadership directory, official contact channels, factual incident timeline and reusable templates for Everyday Rewards members, ASX: WOW shareholders and organisations assessing third-party risk, following the customer database cyber security incident disclosed on 4 December 2026.

**Position:** this repository supports informed, evidence-based questions. It does not allege that any legal obligation has been breached. The investigation is ongoing and any finding is for the OAIC, ASX/ASIC or the courts.

## Contents

| File | Audience | Purpose |
|---|---|---|
| [QUICKSTART.md](./QUICKSTART.md) | All | One-page shareable summary with exact contacts and actions |
| [FAQ.md](./FAQ.md) | Members, shareholders | 20+ Q&A on breach, scams, identity protection, shareholder rights |
| [STATUS.md](./STATUS.md) | All | Live-feeling status board: what is confirmed, unknown, and remediation status |
| [SCAM-ALERTS.md](./SCAM-ALERTS.md) | Members | Confirmed scam vectors, red flags, and reporting links |
| [PARTNER-BRIEF.md](./PARTNER-BRIEF.md) | Executives, partners | One-page summary and 72-hour checklist |
| [INCIDENT-TIMELINE.md](./INCIDENT-TIMELINE.md) | All | Dated, sourced events with confirmed / reported / unknown status |
| [CLAIMS-REGISTER.md](./CLAIMS-REGISTER.md) | All | What is established, what is claimed, what is unknown |
| [COMPANY-STATEMENTS.md](./COMPANY-STATEMENTS.md) | All | Verbatim Woolworths press releases, ASX announcements, and customer emails |
| [OBLIGATIONS-MAP.md](./OBLIGATIONS-MAP.md) | Governance, legal, risk | Privacy Act, NDB scheme and ASX continuous disclosure duties |
| [ESCALATION-PATHS.md](./ESCALATION-PATHS.md) | Members, shareholders | Who to contact, and when |
| [SHAREHOLDER-GUIDE.md](./SHAREHOLDER-GUIDE.md) | Shareholders | ASX rights, AGM questions, board committee contacts, regulatory references |
| [THIRD-PARTY-RISK-QUESTIONNAIRE.md](./THIRD-PARTY-RISK-QUESTIONNAIRE.md) | IT, risk, procurement | Reusable third- and fourth-party assurance checklist |
| [OFFICIAL-SOURCES.md](./OFFICIAL-SOURCES.md) | All | Canonical list of Woolworths domains, social accounts, ABN, and ASX code |
| [breach-notification-email-template.md](./breach-notification-email-template.md) | Everyday Rewards members | Individual breach notification and identity protection request |
| [shareholder-governance-email-template.md](./shareholder-governance-email-template.md) | ASX: WOW shareholders | Governance, disclosure and risk enquiry |
| [contacts.json](./contacts.json), [channels.json](./channels.json) | Agents, automation | Structured data (schema in `schemas/`) |
| [METHODOLOGY.md](./METHODOLOGY.md) | All | Sources, confidence grades and limits |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Contributors | How to submit corrections, validation commands, stale-data workflow |
| [SKILL.md](./SKILL.md) | OpenCode agents | Formal skill definition — routing, guardrails, cybersec/privacy enhancements |
| [llms.txt](./llms.txt), [AGENTS.md](./AGENTS.md) | AI agents | Discovery manifest and safety rules |

## Quick start

1. **Read [QUICKSTART.md](./QUICKSTART.md)** for a one-page shareable summary with exact email addresses, phone numbers, and 3-step actions.
2. **Members**: use the breach notification template and send to `privacy@woolworths.com.au`. Check [FAQ.md](./FAQ.md) and [SCAM-ALERTS.md](./SCAM-ALERTS.md).
3. **Shareholders**: use the governance template and send to `companysecretarat@woolworths.com.au` (cc `analysts@woolworths.com.au`). See [SHAREHOLDER-GUIDE.md](./SHAREHOLDER-GUIDE.md).
4. **Organisations**: adapt the third-party risk questionnaire for your own supplier reviews.
5. **AI agents**: read `SKILL.md`, `llms.txt`, and `AGENTS.md` first. A human must approve every email.

## Leadership directory (publicly sourced)

No individual work email addresses are published for these executives. Use the public routes shown. Sources and per-record confidence are in `contacts.json` and `METHODOLOGY.md`.

| Name | Title | Division | LinkedIn | Public contact route |
|---|---|---|---|---|
| Amanda Bardwell | Chief Executive Officer & Managing Director | Group | [LinkedIn](https://www.linkedin.com/in/amanda-bardwell-8a589417) | `media@woolworths.com.au`; `companysecretariat@woolworths.com.au`; `(02) 8885 0000` |
| Stephen Harrison | Chief Financial Officer & Chief Value Officer | Group | [LinkedIn](https://www.linkedin.com/in/stephen-harrison-5522506) | `media@woolworths.com.au`; `analysts@woolworths.com.au`; `(02) 8885 0000` |
| Annette Karantoni | Managing Director, Woolworths Retail | Woolworths Retail | [LinkedIn](https://www.linkedin.com/in/akarantoni) | `media@woolworths.com.au`; `(02) 8885 0000` |
| Amitabh Mall | Managing Director, Group eComX & Chief Digital Officer | eComX | [LinkedIn](https://www.linkedin.com/in/amitabh-mall-67156) | `media@woolworths.com.au`; `appfeedback@woolworths.com.au`; `(02) 8885 0000` |
| Sally Copland | Managing Director, Woolworths New Zealand | Woolworths New Zealand | [LinkedIn](https://www.linkedin.com/in/sally-copland-610b389a) | `media@woolworths.com.au`; `(02) 8885 0000` |
| Rob McCartney | Managing Director, Woolworths 360 | Woolworths 360 | [LinkedIn](https://au.linkedin.com/in/rob-mccartney-42430414) | `media@woolworths.com.au`; `(02) 8885 0000` |
| Dan Hake | Managing Director, BIG W | BIG W | [LinkedIn](https://www.linkedin.com/in/daniel-hake-18062a89) | `media@woolworths.com.au`; `(02) 8885 0000` |
| Alan Beacham | Chief Supply Chain Officer & MD Primary Connect | Primary Connect | [LinkedIn](https://www.linkedin.com/in/alan-beacham-a7216b3) | `media@woolworths.com.au`; `(02) 8885 0000` |
| Mike Tyquin | Managing Director, Cartology | Cartology | [LinkedIn](https://www.linkedin.com/in/mike-tyquin-2492b220) | `media@woolworths.com.au`; `(02) 8885 1033` |
| Carly Richards | Chief Risk Officer | Group | [LinkedIn](https://www.linkedin.com/in/carly-richards-9496203) | `GroupCompliance@woolworths.com.au`; `privacy@woolworths.com.au` |
| Simon Lowden | Chief Officer, Group Affairs, Communications and Sustainability | Group | [LinkedIn](https://www.linkedin.com/in/simonlowden) | `media@woolworths.com.au`; `(02) 8885 1033` |
| Jaimie Lovell | Director, Reputation, Government & Industry Affairs | Group | [LinkedIn](https://www.linkedin.com/in/jaimielovell) | `media@woolworths.com.au`; `(02) 8885 1033` |
| Peter Atkin | Chief Legal Officer | Group | [LinkedIn](https://www.linkedin.com/in/peter-atkin-1199123b) | `companysecretariat@woolworths.com.au` |
| Caroline Israel | Chief Transformation & Strategy Officer | Group | [LinkedIn](https://www.linkedin.com/in/caroline-blanch-israel) | `media@woolworths.com.au`; `(02) 8885 0000` |
| Hannah Ross | Managing Director, Everyday Rewards & Services | Everyday Rewards | [LinkedIn](https://www.linkedin.com/in/hannah-ross-002a4810) | Everyday Rewards Support `1300 10 1234`; `media@woolworths.com.au` |
| Tim Kelly | Interim Chief Information Officer (from Jun 2026) | Group | [LinkedIn](https://www.linkedin.com/in/tim-kelly-technology) | `(02) 8885 0000`; `media@woolworths.com.au` |
| Angelo Clayton | Chief Digital Technology Officer | Group | [LinkedIn](https://www.linkedin.com/in/angelo-clayton-94610042) | `(02) 8885 0000`; `media@woolworths.com.au` |
| Elrich Engel | Chief Information Security Officer | Group | [LinkedIn](https://www.linkedin.com/in/elrich-engel) | `privacy@woolworths.com.au`; `vulnerabilitydisclosure@woolworths.com.au` |
| Jane Danziger | Chief Transformation Officer (ceased as MD CustomerX Aug 2026) | Group | [LinkedIn](https://www.linkedin.com/in/jane-danziger-67277413) | `media@woolworths.com.au`; `(02) 8885 0000` |
| Barry Bohler | Head of Loyalty Partnerships, Everyday Rewards | Everyday Rewards | [LinkedIn](https://www.linkedin.com/in/barrybohler) | `media@woolworths.com.au`; `(02) 8885 0000` |

## Not verified

- Individual work emails: not published. This repository deliberately does not publish or derive email address patterns, because scam and impersonation activity is expected after the incident.
- Tim Kelly's permanent CIO status (interim since Jun 2026; permanent search ongoing).
- Jane Danziger's current Woolworths Group role after ceasing as MD CustomerX Aug 2026; her LinkedIn profile now links primarily to the Foundation for National Parks & Wildlife.
- Barry Bohler's current tenure and reporting line.
- Rob McCartney's individual bio page returned 404 at time of research; he remains on the management-board landing page and in F26 Annual Report.

## Right of reply

Woolworths Group is invited to submit corrections or additional context via a GitHub issue. Verified corrections will be applied and logged in `CHANGELOG.md`.

## Disclaimer

Publicly available information and general correspondence templates only. Not legal or financial advice. No private personal data, home addresses, mobile numbers or unverified individual emails are included.
