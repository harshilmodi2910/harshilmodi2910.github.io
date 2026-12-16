---
title: "LogSentry"
description: "Authentication log analysis and threat detection from the command line."
rank: 2
featured: true
technologies: ["Python", "Regex Parsing", "Log Analysis", "CLI"]
categories: ["Detection", "Blue Team"]
github_url: "https://github.com/harshilmodi2910/logsentry"
card_title: "LogSentry"
projects_group: detection
finding: "Learned: auth.log timestamps have no year, so the year has to be guessed, and that breaks across a December/January boundary."
---

## Overview

logsentry reads SSH `auth.log` and Apache/Nginx access logs and turns thousands of lines into a short list of things worth a human's attention. It runs on Python 3.9+ with **no dependencies**.

```
python -m logsentry.cli --auth-log /var/log/auth.log --access-log /var/log/nginx/access.log
```

## What it flags

- **Brute force:** 5+ failed SSH logins from one IP within 10 minutes
- **Suspicious success:** a successful login right after 3+ failures from the same IP
- **Web scanning:** 20+ 403/404 responses from one IP within 5 minutes
- **Off-hours logins:** SSH logins between 10 PM and 5 AM, shown as context, not an alert

## How it works

Rule-based parsers pull out the timestamp, source IP, user, and outcome from each line. Events are grouped by IP into time buckets, and thresholds are applied per rule. Results come out as a structured incident summary ready for triage.

## Honest limitations

- `auth.log` timestamps have no year, so the year is inferred, which breaks across a December/January boundary.
- Off-hours detection doesn't account for timezones.
- Detection uses fixed time buckets instead of a true sliding window, so an attack split across a bucket boundary can slip through.

Writing these limitations down taught me as much about detection engineering as writing the rules did.
