---
title: "Phishing Email Analyzer"
description: "Scores raw .eml files for phishing risk from 0–100 using seven weighted signals, including SPF/DKIM/DMARC results, link analysis, and display-name spoofing."
rank: 4
technologies: ["Python", "Email Security", "SPF / DKIM / DMARC", "JSON", "pytest", "GitHub Actions"]
categories: ["Email Security", "Blue Team"]
github_url: "https://github.com/harshilmodi2910/Phishing-Analyzer"
card_title: "Phishing Email Analyzer"
projects_group: detection
finding: "Learned: A missing Authentication-Results header has to count against the email too. Otherwise a message that skips SPF, DKIM and DMARC completely ends up looking cleaner than one that fails them."
---

## Overview

Give it a raw `.eml` file. It parses the headers and body, runs seven checks, and returns a **0–100 risk score** with a low/medium/high label. Checks can trigger partially, not just on or off, so the score shows how it reached its decision.

## The seven signals

1. **Authentication:** SPF, DKIM, and DMARC results from `Authentication-Results` (a missing header counts against the email too)
2. **Suspicious links:** URL shorteners, display text that doesn't match the real destination, and look-alike brand domains
3. **Spoofed display names:** says "PayPal", but sends from an unrelated domain
4. **Dangerous attachments:** executables and scripts, plus the `invoice.pdf.exe` double-extension trick
5. **Newly registered domains**
6. **Reply-To mismatch**
7. **Urgency language:** "act now", "your account will be suspended"

## How the domain age check works

This was the awkward one. My first plan was a live WHOIS lookup every time, but WHOIS servers rate limit, privacy proxies hide creation dates, and the check would hang on any machine without network access. So it tries a live lookup only if the optional python-whois package is installed. Under 30 days old counts fully, under 90 days counts partly. If there's no usable date, it falls back to a heuristic based on the TLD and the shape of the domain name. The fallback is a stand-in, not real WHOIS data.

## Usage

```bash
python -m phishing_analyzer.cli --file sample.eml
python -m phishing_analyzer.cli --batch tests/sample_emails/ --json-out report.json
```

You can override the weights with `--weights-config` without touching the code, and `--verbose` prints the reasoning under each signal.

## Sample output

```
score:     83.2 / 100
risk:      HIGH

signals:
  [X] authentication             + 22.0  3 of 3 auth checks failed or missing
  [X] reply_to_mismatch          +  8.0  Reply-To domain does not match From domain (app1e.com)
  [X] suspicious_links           + 20.0  1 of 1 link(s) flagged as suspicious
  [X] urgency_language           +  8.0  found 6 urgency/pressure phrase match(es)
  [X] spoofed_display_name       + 10.2  display name says 'Apple ID Support' but sends from 'app1e.com'
  [X] attachment_flags           + 15.0  1 attachment(s) flagged
  [ ] newly_registered_domain    +  0.0  no WHOIS data available for app1e.com
```

That's one of the ten sample .eml files in the repo, a fake Apple ID lockout from app1e.com.

## Testing

63 pytest tests run in GitHub Actions on Python 3.10, 3.11 and 3.12, against ten sample .eml files that cover different mixes of signals, including two legitimate emails that should score low.

## Limitations

- False positives are real. A legit company with a broken DNS setup fails SPF the same way an attacker does, and normal marketing emails trip the urgency check all the time. There's no allowlist.
- The authentication check trusts the Authentication-Results header, so it's reading a claim from the mail server. It can't re-verify SPF or DKIM itself.
- A patient attacker gets through. An aged domain, calm wording and valid SPF/DKIM on a domain they own will score low. Business email compromise from a real mailbox is basically invisible to it.
