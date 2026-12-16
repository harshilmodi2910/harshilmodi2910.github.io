---
title: "ReconPy"
description: "A network reconnaissance tool built to understand what happens during the recon phase, not just read about it."
rank: 3
technologies: ["Python", "Sockets", "ThreadPool Concurrency", "pytest", "GitHub Actions"]
categories: ["Network Security", "Recon"]
github_url: "https://github.com/harshilmodi2910/reconpy"
card_title: "ReconPy"
projects_group: tools
card_note: "Built for authorized use only: scan hosts and networks you own or have written permission to test."
finding: "Learned: banner grabbing beats guessing from the port number. SSH on port 8080 is still reported as SSH."
---

## Why I built it

Most beginner port-scanner tutorials stop at a 30-line `socket.connect()` loop. I wanted answers to specific questions: why real scanners support SYN scans and a simple one can't, how banner grabbing beats guessing from port numbers, and how you can infer an OS from network behavior alone.

## What it does

- **Concurrent TCP connect scanning** across ports or ranges
- **Banner-based service identification**, so SSH on port 8080 is still reported as SSH, not "http-alt"
- **OS fingerprinting** from the ICMP reply TTL, with banner hints as a fallback
- **Readable terminal output or JSON** for piping into other tools

```bash
reconpy 192.168.1.10 --ports 22,80,443,8080
reconpy 192.168.1.10 --ports 1-1024 --json
```

## What I found out

- Why no SYN scan: a SYN scan sends the first packet and never finishes the handshake, which needs raw sockets, so root on Linux/Mac or admin on Windows. I went with a full TCP connect scan instead. It's slower and noisier, but it runs for any user on any OS.
- Why banners beat port numbers: port numbers are just convention. If SSH is running on 8080, the banner still says SSH, so the banner wins over the port lookup.
- Why OS guesses from TTL are shaky: Linux defaults to 64, Windows to 128, network gear often to 255, and every router on the way knocks it down by one. A NAT or firewall in between can rewrite it, and the ping needs admin rights anyway. That's why the output says "Linux/Unix (TTL≈64)" and not just "Linux". It's a guess, and the label shows where it came from.

## Testing

**39 unit and integration tests** run in GitHub Actions on Windows, Linux, and macOS. The integration tests bind a real local socket and check that the scanner actually finds it.

## Authorized use only

reconpy is meant for systems you own or have written permission to test, like a home lab, DVWA, or a TryHackMe box. The repo includes an authorized-use guide.
