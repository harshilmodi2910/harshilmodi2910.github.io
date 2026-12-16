---
title: "Compliance Checklist Automation"
description: "Checks 12 controls from the CIS Ubuntu 22.04 Benchmark on a Linux host and gives remediation guidance and JSON reports. No dependencies, and it runs without root."
rank: 5
technologies: ["Python", "CIS Benchmarks", "pytest", "GitHub Actions"]
categories: ["GRC", "Hardening"]
github_url: "https://github.com/harshilmodi2910/Compliance-Checklist-Automation"
card_title: "Compliance Checklist Automation"
projects_group: grc
finding: "Learned: an incomplete scan shouldn't look like a normal failure, so it gets its own exit code."
---

## Overview

A CLI that reads a Linux system's config files and checks them against **12 rules** based on the CIS Ubuntu Linux 22.04 LTS Benchmark. Every rule gets a pass or fail, and each failure comes with a one-line fix.

## Rules covered

| Area | Checks | CIS IDs |
|---|---|---|
| Password policy | `PASS_MAX_DAYS`, `PASS_MIN_DAYS`, `PASS_WARN_AGE`, `pwquality` minimum length | 5.5.1.1, 5.5.1.2, 5.5.1.3, 5.4.1 |
| SSH | `PermitRootLogin no`, `PermitEmptyPasswords no`, `MaxAuthTries ≤ 4`, `X11Forwarding no` | 5.2.7, 5.2.9, 5.2.12, 5.2.18 |
| Firewall | UFW enabled | 3.5.1.3 |
| File permissions | `/etc/passwd`, `/etc/shadow`, and `sshd_config` mode and ownership | 6.1.1, 6.1.5, 5.2.1 |

IDs are from the CIS Ubuntu 22.04 LTS Benchmark v1.0.0. My first draft had six of them wrong, so I checked each one again before publishing.

## Engineering details

- **Custom config parsers** that handle OpenSSH `Include` precedence and default fallbacks
- **`--target` simulated filesystem roots**, so checks can run against sample directories without root
- **37 pytest tests** in GitHub Actions CI
- **Meaningful exit codes:** 0 when everything passes, 1 when any rule fails, 2 when the scan was incomplete, because an incomplete scan shouldn't look like a normal failure

```bash
python -m checker --target tests/sample_configs/failing --json-out report.json
```

## Why only 12 rules

I wanted to be able to explain every rule, including why each threshold is what it is. Each one also had to work from a config file or file metadata, so the tool can be demoed on a laptop without root. It isn't CIS-CAT and isn't endorsed by CIS.
