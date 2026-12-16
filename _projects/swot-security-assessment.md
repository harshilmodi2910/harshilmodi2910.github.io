---
title: "Security Operations Assessment (SWOT)"
description: "A two-part graduate assessment of a small web development company I used to work for. First a SWOT analysis of its security operations, then a contingency plan for the gaps it turned up."
card_description: "A two-part graduate assessment of a small web development company I used to work for: a SWOT analysis of its security operations, then a contingency plan covering continuity, disaster recovery and incident response."
rank: 9
tech_label: "Skills used"
technologies: ["SWOT Analysis", "NIST SP 800-61", "Business Continuity", "Disaster Recovery", "ISO 27001", "Executive Reporting"]
card_tags: ["SWOT Analysis", "NIST SP 800-61", "BCP / DR", "Executive Reporting"]
categories: ["GRC", "Security Operations", "Academic"]
course: "ISEC-635 Information Security Operations Management, Nova Southeastern University, 2026"
projects_group: grc
finding: "Found: The company had decent technical basics like RBAC, a VPN and monthly patching. What it didn't have was a person who owned security or a written plan for when something went wrong."
---

## Overview

The company is a web development and IT services firm in India with around 40 people across development, IT, sales, HR and finance. It builds custom web apps and Python-based software and handles a lot of sensitive client data: login credentials, payment integrations, source code. I worked there before my master's, so I wasn't guessing about how things ran day to day.

The project had two parts. The first was an assessment of where its security operations stood. The second was a plan for what to do about it, written as an executive summary for leadership.

## Part 1: SWOT assessment

| Strengths | Weaknesses |
|---|---|
| One IT admin managing all infrastructure | No CISO or dedicated security team |
| Role-based access on production systems | No formal incident response plan |
| Regular OS patching | Small security budget, no SIEM |
| VPN for remote developers | Onboarding-only security awareness |

| Opportunities | Threats |
|---|---|
| Affordable SIEM like Wazuh | Phishing and social engineering |
| ISO 27001 certification | Ransomware aimed at small businesses |
| MFA across all systems | Third-party and supply chain risk |
| A real security awareness program | India's new DPDP Act |

The three gaps I ranked highest, and what I recommended:

1. **Nobody owns security.** Decisions were reactive, and there was no risk register or roadmap. Recommendation: a virtual CISO, since a full-time hire isn't realistic at this size.
2. **No incident response plan.** In a ransomware event the team would be improvising. Recommendation: a written plan following the NIST SP 800-61 lifecycle, with set roles and regular tabletop exercises.
3. **Training stops after onboarding.** Recommendation: quarterly phishing simulations and role-specific training, tracked by department managers.

## Part 2: Contingency and operations plan

- **Three plans that fit together.** A business continuity plan to keep client work moving, a disaster recovery plan to rebuild after something like ransomware or a flood, and an incident response plan for the first hours of a confirmed incident, with an incident commander and a printed contact tree in case email and chat are down.
- **Business impact analysis.** Active client repositories came out as the most critical asset, with a 4 hour recovery time objective and a 1 hour recovery point objective.
- **Backups.** 3-2-1 (three copies, two media, one off-site), every backup encrypted, and restore tests twice a year.
- **A plan for the most critical system.** The project management platform, Git repos and shared client files sit together, so they got the deepest controls: MFA, least-privilege access tied to project assignments, signed commits, required peer review before merges, and NDAs for staff and contractors.
- **Patch cadence.** OS patches monthly, dev tooling weekly, critical vulnerabilities within 72 hours.

## What I took away

Writing it from the inside was harder than I thought. I could see the weak spots, but I also knew why they were there. One IT admin was the whole IT department, and the company wasn't going to hire a security team. So most of my recommendations had to be things one person or an outside vCISO could actually run. A few of the "best practice" answers I started with didn't survive that test.
