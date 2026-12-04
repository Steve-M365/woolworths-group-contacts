# AGENTS.md — AI Automation & Agent Usage Guide

This repository (`Steve-M365/woolworths-group-contacts`) is structured for safe, deterministic use by AI assistants, MCP workflows, and automation agents.

## 1. Authoritative Files

- **`contacts.json`** — Use this file (not Markdown scraping) to look up Woolworths Group executive titles, divisions, LinkedIn profiles, public contact routes, and citation URLs.
- **`channels.json`** — Use this file to select the correct official functional email address, phone number, or support portal.
- **`breach-notification-email-template.md`** — Use for Everyday Rewards members requesting individual breach confirmation and identity protection.
- **`shareholder-governance-email-template.md`** — Use for Woolworths Group Limited (ASX: WOW) shareholders submitting governance, continuous disclosure, and risk enquiries.

## 2. Deterministic Routing Rules

| User Intent | Template File | To | Cc |
|---|---|---|---|
| Everyday Rewards member breach enquiry / identity protection | `breach-notification-email-template.md` | `privacy@woolworths.com.au` | None |
| Retail or institutional shareholder governance enquiry | `shareholder-governance-email-template.md` | `companysecretariat@woolworths.com.au` | `analysts@woolworths.com.au` |
| Reporting a security vulnerability | None (free-form) | `vulnerabilitydisclosure@woolworths.com.au` | None |
| Reporting a phishing email or scam SMS | None (free-form) | `hoax@woolworths.com.au` | None |

## 3. Mandatory Placeholders (Must Collect From User Before Drafting)

Never send an email containing unfilled bracketed placeholders:

- **Member template:** `[Your full name]`, `[last 4 digits]`, `[Your phone number]`
- **Shareholder template:** `[Your full name]`, `[HIN / SRN — optional]`, `[Your email address]`, `[Your phone number]`

## 4. Safety & Accuracy Guardrails

1. **Human-in-the-loop required:** Always show the fully populated recipient, subject, and body to the user and obtain explicit confirmation before calling any email-sending tool.
2. **Never fabricate personal executive emails:** Every executive in `contacts.json` has `email_status: "Not published"`. Do not guess or auto-send to pattern-derived individual addresses.
3. **Preserve citations:** When answering factual questions using `contacts.json`, cite the URLs in each object's `sources` array and note the `last_updated` date (`2026-12-05`).
4. **No PII commits:** Never commit personal phone numbers, card numbers, HIN/SRN values, or private correspondence back to this public repository.
