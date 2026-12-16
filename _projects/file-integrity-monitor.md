---
title: "File Integrity Monitor"
description: "Hashes a directory into a JSON baseline, then reports which files were added, removed, or modified since. Standard library only."
rank: 6
technologies: ["Python", "SHA-256 / BLAKE2", "pytest", "GitHub Actions"]
categories: ["Detection", "Blue Team"]
github_url: "https://github.com/harshilmodi2910/File-Integrity-Monitor"
card_title: "File Integrity Monitor"
projects_group: detection
finding: "Learned: renames show up as a removal plus an addition, and permission or ownership changes go unnoticed."
---

## Overview

A small version of what AIDE or Tripwire do. The first run hashes every file under a directory and saves the result as a baseline. A later run hashes the directory again and reports what was **added**, **removed**, or **modified**, with the old and new hash, size, and modification time for each changed file. Python 3.9 or newer, standard library only.

## Usage

```bash
python -m fim --baseline path/to/dir
python -m fim --check path/to/dir
```

```
MODIFIED (1)
  docs/notes.txt
    hash:  123de939f995d0d5... -> 563520bd29cfa342...
    size:  10 -> 24 bytes (+14)

ADDED (1)
  todo.txt

REMOVED (1)
  old.txt

Summary: 1 added, 1 removed, 1 modified, 0 unreadable
```

## Engineering details

- **Choice of algorithm:** SHA-256 by default, with SHA-512, BLAKE2b, and SHA-1 (kept only for comparing against older checksum lists, since the first practical SHA-1 collision was published in 2017)
- **Settings live in the baseline.** The algorithm, exclude patterns, and recursion setting are saved with the hashes and read back by `--check`, so a mismatch can't show up as a pile of fake changes
- **Careful about what it scans:** symlinks, sockets, and device files are skipped; `.git` and `__pycache__` are always excluded; the baseline file skips itself by its exact path
- **Unreadable files are reported, not ignored:** a file it couldn't read is a file it couldn't verify, so it counts against the run
- **Change-while-reading check:** size and modification time are compared before and after hashing, and a file that moved mid-read is flagged
- **Script-friendly exit codes:** 0 for no changes, 1 for changes or unreadable files, 2 when the tool couldn't do what was asked, so it works from cron
- **26 pytest tests** covering each kind of change, excludes, symlinks, unreadable files, a corrupted baseline, and the CLI exit codes

## A design decision: where the baseline lives

This took longer than I expected. My first idea was to keep the baseline inside the folder being monitored, but then the baseline reported itself as modified on every check, since it was one of the files being hashed. Excluding it by name worked until I thought about a real file with the same name deeper in the tree. A fixed folder in the home directory fixed that, but then two projects would share one baseline. I ended up with .fim_baseline.json in the current directory, a --baseline-file option, and a skip based on the file's resolved path, so only that exact file is ignored. I'm still not fully sure it beats the home directory option.

## What it doesn't do

The README's limitations section is long on purpose: permission and ownership changes go unnoticed, the baseline isn't signed, renames look like a removal plus an addition, and there's no watch mode. Each one is written up with what it would take to fix.

For comparison, Wazuh, which I run in my home lab, has its own FIM module (syscheck) that scans on a schedule or in real time and does track permissions and ownership. This tool is a one-shot learning version of that idea.
