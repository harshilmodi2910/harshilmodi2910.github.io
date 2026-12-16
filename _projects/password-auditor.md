---
title: "Password Auditor"
description: "Scores password strength, estimates brute-force times under assumed guess rates, and flags weak hashing algorithms like MD5, SHA-1, and NTLM."
rank: 7
technologies: ["Python", "Password Security", "Hashing", "pytest", "GitHub Actions"]
categories: ["Identity", "AppSec"]
github_url: "https://github.com/harshilmodi2910/password-auditor"
card_title: "Password Auditor"
projects_group: tools
finding: "Learned: entropy rates Password1! like ten random characters, but it's one of the first guesses in a wordlist attack. So the strength label comes from rules."
---

## Overview

Three checks in one CLI: a **0–100 strength score** with a label from Very Weak to Strong, **brute-force time estimates** for four attack scenarios, and a **rating for a password hash's algorithm**. It's an estimator: it doesn't crack anything, and the guess rates behind the time estimates are labelled as assumptions. Python 3.10 or newer, no dependencies.

## Usage

```bash
python -m auditor                      # hidden prompt
printf 'Kq9#Zm2$Xv7!' | python -m auditor --stdin
python -m auditor --hash 5f4dcc3b5aa765d61d8327deb882cf99
```

```
Score:      90/100 (Strong)
Online, rate limited  over a trillion years   (assumed 100 guesses/hour)
Offline, fast hash    about 900 thousand years   (assumed 10 billion guesses/second)
```

### Checking a hash

```
python -m auditor --hash 5f4dcc3b5aa765d61d8327deb882cf99

  Length:     32
  Detected:   MD5 or NTLM or LM
  Rating:     WEAK (broken or obsolete for passwords)

  Note: More than one algorithm fits. The rating uses the worst of them.
```

That's the MD5 of the word 'password'.

## How it works

- **Strength score:** length, character variety, repeated or sequential patterns, and distinct characters add up to 100. Passwords on the SecLists 10k common list are capped at 10, and short passwords are capped too
- **Brute-force estimates:** the average case (half of all combinations) divided by a guess rate, from online rate-limited attacks to offline attacks on a fast hash
- **Hash detection:** recognises bcrypt, Argon2, scrypt, the `crypt` family, and PBKDF2 by prefix, and guesses MD5, NTLM, SHA-1, and SHA-2 by hex length
- **Hash ratings:** broken or obsolete (MD5, SHA-1, NTLM, LM), wrong tool (plain, unsalted SHA-2), or OK with parameters to check. bcrypt under cost 10 and PBKDF2 under 100,000 iterations are downgraded
- **Never echoes the password,** and warns when one is passed on the command line, where it lands in shell history
- **29 pytest tests** run in GitHub Actions on Python 3.10, 3.11, and 3.12

## A design decision: entropy or rules

Entropy was the obvious way to score, but it rates `Password1!` as ten random picks from 95 characters, and that's one of the first things a wordlist attack tries. So the label comes from rules, the times come from the pool math, and the report says the times only describe blind brute force. The README is upfront that the weights are guesses and that [zxcvbn](https://github.com/dropbox/zxcvbn) is the better choice for anything real.

## One fact about hashing

NTLM hashes are unsalted. It's MD4 of the password with nothing random mixed in, so two accounts with the same password end up with the same hash.
