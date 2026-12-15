---
title: "Phishing Email Analyzer"
description: "Scores raw .eml files for phishing risk from 0–100 using seven weighted signals, including SPF/DKIM/DMARC results, link analysis, and display-name spoofing."
rank: 4
technologies: ["Python", "Email Security", "SPF / DKIM / DMARC", "JSON"]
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

## Usage

```bash
python -m phishing_analyzer.cli --file sample.eml
python -m phishing_analyzer.cli --batch tests/sample_emails/ --json-out report.json
```

You can override the weights with `--weights-config` without touching the code, and `--verbose` prints the reasoning under each signal.
