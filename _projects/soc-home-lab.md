---
title: "Wazuh SOC Home Lab"
description: "A detection lab built to learn how an analyst gets from \"something ran on an endpoint\" to \"here's what the alert tells me, and here's what it misses.\""
rank: 1
featured: true
technologies: ["Wazuh 4.14", "Sysmon", "Atomic Red Team", "Kali Linux", "VirtualBox", "MITRE ATT&CK"]
categories: ["SOC", "Detection"]
github_url: "https://github.com/harshilmodi2910/wazuh-soc-home-lab"
projects_group: featured
card_image: "/public/projects/soc-home-lab/cover.svg"
card_image_alt: "Illustration of the lab: a terminal window running an Atomic Red Team test against the Windows 11 endpoint"
finding: "Found: a port scan from Kali raised no alert at all. The Windows firewall dropped the packets before anything was logged."
---

## Overview

Three VMs on an isolated VirtualBox host-only network:

| VM | Role |
|---|---|
| **ubuntu-wazuh** | Wazuh all-in-one server: manager, indexer, and dashboard |
| **win11-victim** | Windows 11 with Sysmon (SwiftOnSecurity config) and the Wazuh agent |
| **kali** | The attacking and scanning machine |

I ran five scenarios against the Windows endpoint. For each one I wrote down what I ran, what Wazuh showed, how I read the alert, and where detection fell short.

## Results

| # | Scenario | Technique | Outcome |
|---|---|---|---|
| 1 | System information discovery | T1082 | Detected, but only as generic cmd-shell alerts (level 4), not tagged T1082 |
| 2 | Create a local account | T1136.001 | Detected by a specific rule (92040) at **level 12** and tagged correctly |
| 3 | Scheduled task persistence | T1053.005 | Partial: process alerts fired, but no rule named the scheduled task |
| 4 | Port scan from Kali | T1046 | **No alert at all**: the Windows firewall dropped the packets before anything was logged |
| 5 | Triage of alerts I didn't cause | T1546.011 / T1570 / T1105 | Three alerts (levels 12, 6, 15) investigated by hand and judged most likely to be benign Windows/PowerShell activity |

## What I took away

- **A high level number is where you start, not the verdict.** The level 12 and 15 alerts in scenario 5 were most likely Windows doing its own work. The level 3–4 alerts were the real attacks.
- **Default rules read process chains well** (PowerShell → cmd, `net.exe` → `net1.exe`), but they don't always name the technique being simulated.
- **No alert doesn't mean nothing happened.** The port scan produced zero events because of the firewall profile, not because the attacker was clever.
- **Logs are sensitive data.** The test account's password was readable in the full command line captured by the alert.
- **Clock sync matters.** Correlating across sources means managing time on every one of them.

## Limitations

Wazuh alert timestamps and Sysmon event times differed by up to about 35 seconds, in both directions (Wazuh earlier in some samples, later in others), because the VM clocks weren't synchronized and, for some alerts, because of delivery delay. Alerts are matched to tests by sequence and command line, not by exact timestamp.
