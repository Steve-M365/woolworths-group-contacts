# Dark-Web Monitoring Guide — Woolworths Group Cyber Incident

*Last updated: 5 December 2026. This guide covers the Woolworths Group customer database incident disclosed on 4 December 2026.*

---

## What is dark-web monitoring?

The **dark web** is the portion of the internet not indexed by search engines. It includes marketplaces, forums, and paste sites where stolen data is bought and sold.

**Dark-web monitoring** is the practice of scanning these sites — and known breach databases — to detect whether your personal information (email, passwords, ID numbers) has appeared in a data leak.

For everyday consumers, dark-web monitoring usually means:

1. **Checking breach databases** such as HaveIBeenPwned to see if your email or phone was exposed in a known breach.
2. **Enabling notifications** so you are alerted if your email appears in a future breach.
3. **Using a credit monitoring or identity-protection service** that scans underground markets on your behalf.

---

## What Woolworths data might appear on the dark web?

Woolworths Group confirmed the following data was accessed in the December 2026 incident:

| Data field | On the dark web? | Risk |
|---|---|---|
| Full name | Likely | Phishing, social engineering |
| Date of birth | Likely | Identity theft |
| Home address | Likely | Physical security risk, mail fraud |
| Email address | Likely | Phishing, credential stuffing |
| Phone number | Likely | Smishing (SMS phishing), vishing |
| Everyday Rewards card number | Likely | Loyalty account takeover |

Woolworths stated the following were **not** accessed:

- Payment card (credit/debit) details
- Bank account details
- Passwords
- Transaction histories
- Government-issued ID (e.g., driver's licence)

**Note:** Even fields Woolworths says were "not accessed" can appear on the dark web if they were exposed in *previous* unrelated breaches. Run a check at [haveibeenpwned.com](https://haveibeenpwned.com) to assess your full exposure.

---

## Free and paid monitoring options

### Free options

| Service | What it does | Link |
|---|---|---|
| **HaveIBeenPwned** | Check email against 1000+ breaches; subscribe to notifications | [haveibeenpwned.com](https://haveibeenpwned.com) |
| **HIBP — Notify Me** | Free email alert if your address appears in a future breach | [haveibeenpwned.com/NotifyMe](https://haveibeenpwned.com/NotifyMe) |
| **OAIC — Notifiable Data Breaches search** | Search OAIC's public register of eligible data breaches | [oaic.gov.au/privacy/notifiable-data-breaches/search-notifiable-data-breaches/](https://www.oaic.gov.au/privacy/notifiable-data-breaches/search-notifiable-data-breaches/) |
| **Scamwatch** | Check and report scams; sign up for alerts | [scamwatch.gov.au](https://www.scamwatch.gov.au) |
| **ACSC — Stay Smart Online** | Free cyber-security advice and alert service | [cyber.gov.au](https://www.cyber.gov.au) |

### Paid options

| Service | What it includes | Notes |
|---|---|---|
| **Equifax Credit Guard** | Dark-web monitoring, credit file access, fraud alerts | Includes credit ban option |
| **Experian Identity Protect** | Dark-web scanning, credit monitoring, insurance | Bundled with some bank products |
| **Illion Credit Alert** | Credit monitoring, fraud alerts | Check with your bank for discounts |
| **Dedicated identity-protection services** | McAfee, Norton, etc. | Varies by tier; assess value vs. free options |

**Recommendation:** Start with free tools. Consider a paid credit-monitoring service only if you have specific concerns about identity theft, especially if your driver's licence or passport number may have been exposed in *other* breaches.

---

## How to place a credit ban (credit freeze)

A **credit ban** (also called a credit freeze) prevents credit providers from accessing your credit report without your explicit consent. This blocks most new credit applications in your name.

**Australia has three main credit reporting bodies (CRBs):**

### 1. Equifax

- **Online:** [equifax.com.au/personal/credit-report/ban-request](https://www.equifax.com.au/personal/credit-report/ban-request)
- **Phone:** 1300 634 982 (within Australia)
- **What you need:** Driver's licence number, or passport + Medicare card details
- **Cost:** Free
- **Duration:** Until you lift it (you can lift temporarily for a specific application)

### 2. Experian

- **Online:** [experian.com.au/consumer/place-credit-ban](https://www.experian.com.au/consumer/place-credit-ban)
- **Phone:** 1300 381 224 (within Australia)
- **What you need:** Driver's licence or passport + two points of ID
- **Cost:** Free
- **Duration:** Until you lift it

### 3. Illion (formerly Dun & Bradstreet)

- **Online:** [illion.com.au/consumer/place-credit-ban](https://www.illion.com.au/consumer/place-credit-ban)
- **Phone:** 1300 734 813 (within Australia)
- **What you need:** Driver's licence or passport + two points of ID
- **Cost:** Free
- **Duration:** Until you lift it

**Important tips:**

- Place a ban with **all three** CRBs — credit providers may use any of them.
- A credit ban will not affect your existing credit cards or loans.
- If a scammer has your name and DOB *only*, a credit ban is a strong defence against new fraudulent credit accounts.
- You can temporarily lift a ban in 24 hours if you are applying for credit yourself.
- Check your **free credit report** annually at [moneysmart.gov.au](https://www.moneysmart.gov.au).

---

## How to enable MFA on Everyday Rewards

Multi-factor authentication (MFA) adds an extra layer of security beyond your password. Woolworths has stated that passwords were not accessed in this incident, but MFA protects you against future credential-stuffing attacks if your email/password combo appears in another breach.

**Steps to enable MFA on Everyday Rewards:**

1. Open the **Everyday Rewards app** (or visit [everyday.com.au](https://www.everyday.com.au))
2. Go to **Settings** → **Account settings** → **Security**
3. Tap **Enable two-factor authentication** or **Add verification method**
4. Follow the prompts — typically you will need to:
   - Confirm your phone number (SMS code), or
   - Set up an authenticator app (Google Authenticator, Authy, 1Password, etc.)
5. Save the backup codes in a secure location (e.g., password manager)

**If the Everyday Rewards app or website is still restricted** (as at 5 December 2026), Woolworths has confirmed card scanning and shopping continue. Check [woolworthsgroup.com.au/au/en/privacy.html](https://www.woolworthsgroup.com.au/au/en/privacy.html) for restoration updates.

**Also enable MFA on:**

- Your primary email account (if compromised, all other accounts are at risk)
- Your bank accounts
- Social media accounts
- Any service that stores payment information

---

## What to do if your data appears on a leak site

If you discover your personal information (name, DOB, address, email, phone) on a public leak site or paste site:

### Immediate actions

1. **Do not interact with the site.** Do not click links, download files, or contact anyone claiming to have your data.
2. **Document what you found.** Take a screenshot (with the URL visible) and note the date and time.
3. **Change your passwords** for any accounts that use the exposed email address.
4. **Enable MFA** on all accounts immediately.
5. **Contact your bank** if any financial information was exposed (even if Woolworths said card details were not accessed, check for other breaches).
6. **Place a credit ban** with Equifax, Experian, and Illion (see above).
7. **Alert Woolworths.** Forward the details to `privacy@woolworths.com.au`.
8. **Report to authorities:**
   - **IDCARE** (1800 595 160 or [idcare.org](https://www.idcare.org)) — Australia's national identity and cyber support service
   - **ReportCyber** ([cyber.gov.au/report-and-recover/report](https://www.cyber.gov.au/report-and-recover/report)) — Report a cybercrime
   - **Scamwatch** ([scamwatch.gov.au/report-a-scam](https://www.scamwatch.gov.au/report-a-scam)) — If the leak involves a scam targeting you
   - **OAIC** ([oaic.gov.au/privacy/notifiable-data-breaches/report-notifiable-data-breach](https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-notifiable-data-breach)) — If you believe a notifiable data breach has not been reported

### Ongoing vigilance

- Monitor your bank and credit card statements weekly for unusual transactions.
- Check your credit file every few months (free via MoneySmart).
- Consider a paid identity-protection service if you are at elevated risk (e.g., public figure, high-net-worth individual).
- Be suspicious of any unexpected email, SMS, or phone call — especially if it references Woolworths, Everyday Rewards, or any recent purchase.

---

## Key contacts

| Organisation | Contact | Notes |
|---|---|---|
| **IDCARE** | 1800 595 160 or [idcare.org](https://www.idcare.org) | Free identity and cyber support for Australians |
| **ReportCyber** | [cyber.gov.au/report](https://www.cyber.gov.au/report-and-recover/report) | Report cybercrime to the Australian Cyber Security Centre |
| **Scamwatch** | [scamwatch.gov.au/report-a-scam](https://www.scamwatch.gov.au/report-a-scam) | Report scams |
| **OAIC** | [oaic.gov.au](https://www.oaic.gov.au) | Office of the Australian Information Commissioner |
| **ACSC** | [cyber.gov.au](https://www.cyber.gov.au) | Australian Cyber Security Centre — advice and alerts |
| **Equifax** | 1300 634 982 | Credit ban and credit report |
| **Experian** | 1300 381 224 | Credit ban and credit report |
| **Illion** | 1300 734 813 | Credit ban and credit report |
| **Woolworths privacy** | `privacy@woolworths.com.au` | Breach notification and identity protection request |
| **Woolworths scams** | `hoax@woolworths.com.au` | Forward suspicious emails and SMS |
| **Woolworths media** | `media@woolworths.com.au` | General enquiries and official statements |
| **Woolworths Privacy Centre** | [woolworthsgroup.com.au/au/en/privacy.html](https://www.woolworthsgroup.com.au/au/en/privacy.html) | Incident FAQ and updates |

---

## Further reading

- [Woolworths Privacy Centre](https://www.woolworthsgroup.com.au/au/en/privacy.html) — Official incident information
- [OAIC — Notifiable Data Breaches scheme](https://www.oaic.gov.au/privacy/notifiable-data-breaches/) — Your rights under the Privacy Act
- [MoneySmart — Credit reports](https://www.moneysmart.gov.au/borrowing-and-credit/credit-reports-and-scores) — Free annual credit reports
- [ACSC — Identify and report scams](https://www.cyber.gov.au/acsc/small-and-medium-businesses/identify-and-report-scams) — Scam awareness

---

*This guide is provided as a public-interest resource. It is not legal or financial advice. This repository is independent and not affiliated with Woolworths Group Limited.*
