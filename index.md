---
layout: default
ribbons: true
title: "Cybersecurity Analyst Portfolio"
description: "Harshil Modi, cybersecurity graduate (MS Cybersecurity Management, Nova Southeastern University) with hands-on experience in network monitoring, vulnerability scanning, SIEM detection, and GRC. CompTIA Security+ and AWS Cloud Practitioner."
scripts: |
  <script type="importmap">{"imports": {"three": "/assets/three/three.module.js"}}</script>
  <script type="module">
    // (plain paths: Jekyll does not run Liquid inside front matter; the site is served from the domain root)
    // Load the 3D shield (a decorative layer behind the intro text) once the page is idle
    const el = document.getElementById('shield-3d');
    if (el) {
      const start = () => import('/assets/js/shield3d.js?v=13')
        .then((m) => m.mountShield(el, { shapes: '/assets/3d/cyber-security-shapes.json', background: true, pointerArea: el.closest('.intro') }))
        .catch(() => el.classList.add('is-failed'));
      'requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300);
    }
  </script>
---

<div class="hero">
    <header class="intro">
        <div class="intro-main">
        <div class="photo-blob">
            <svg class="photo-blob-defs" width="0" height="0" aria-hidden="true" focusable="false">
                <clipPath id="photo-blob-clip" clipPathUnits="objectBoundingBox">
                    <path d="M0.5 0C0.597 0 0.712 0.125 0.791 0.209C0.871 0.292 0.981 0.405 0.978 0.5C0.975 0.595 0.855 0.692 0.776 0.776C0.696 0.859 0.597 0.995 0.5 1C0.403 1.005 0.269 0.89 0.193 0.807C0.117 0.724 0.041 0.6 0.044 0.5C0.047 0.4 0.133 0.292 0.209 0.209C0.285 0.125 0.403 0 0.5 0Z">
                        <animate attributeName="d" dur="11s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1" values="M0.5 0C0.597 0 0.712 0.125 0.791 0.209C0.871 0.292 0.981 0.405 0.978 0.5C0.975 0.595 0.855 0.692 0.776 0.776C0.696 0.859 0.597 0.995 0.5 1C0.403 1.005 0.269 0.89 0.193 0.807C0.117 0.724 0.041 0.6 0.044 0.5C0.047 0.4 0.133 0.292 0.209 0.209C0.285 0.125 0.403 0 0.5 0Z;M0.552 0.069C0.667 0.08 0.837 0.112 0.893 0.191C0.949 0.271 0.904 0.433 0.887 0.547C0.871 0.661 0.868 0.816 0.795 0.876C0.722 0.936 0.565 0.92 0.451 0.909C0.336 0.898 0.167 0.885 0.107 0.809C0.047 0.732 0.075 0.565 0.091 0.451C0.107 0.337 0.128 0.188 0.205 0.124C0.282 0.06 0.437 0.058 0.552 0.069Z;M0.618 0.037C0.707 0.06 0.774 0.203 0.835 0.301C0.896 0.399 1.002 0.525 0.984 0.624C0.967 0.722 0.829 0.85 0.733 0.892C0.636 0.935 0.511 0.903 0.404 0.878C0.296 0.853 0.154 0.827 0.089 0.744C0.024 0.66 -0.02 0.473 0.016 0.376C0.051 0.28 0.201 0.221 0.301 0.165C0.401 0.108 0.529 0.014 0.618 0.037Z;M0.525 0.089C0.64 0.098 0.79 0.11 0.858 0.183C0.926 0.256 0.938 0.411 0.933 0.526C0.929 0.641 0.908 0.803 0.832 0.874C0.755 0.946 0.577 0.974 0.473 0.955C0.369 0.936 0.283 0.839 0.208 0.759C0.133 0.678 0.03 0.577 0.023 0.471C0.016 0.366 0.085 0.19 0.168 0.126C0.252 0.062 0.41 0.079 0.525 0.089Z;M0.5 0C0.597 0 0.712 0.125 0.791 0.209C0.871 0.292 0.981 0.405 0.978 0.5C0.975 0.595 0.855 0.692 0.776 0.776C0.696 0.859 0.597 0.995 0.5 1C0.403 1.005 0.269 0.89 0.193 0.807C0.117 0.724 0.041 0.6 0.044 0.5C0.047 0.4 0.133 0.292 0.209 0.209C0.285 0.125 0.403 0 0.5 0Z"/>
                    </path>
                </clipPath>
            </svg>
            <img class="intro-photo" src="{{ '/photos/harshil.jpg' | relative_url }}" alt="Harshil Modi" width="371" height="371" loading="eager">
        </div>
        <div class="intro-text">
            <div class="intro-3d intro-3d-bg" id="shield-3d" aria-hidden="true"></div>
            <h1 class="cv-name intro-name">Harshil <span class="ital">Modi</span></h1>
            <p class="cv-role"><span class="sr-only">Cybersecurity Analyst</span><span class="role-glitch" aria-hidden="true">Cybersecurity Analyst</span> <span class="nowrap"><span class="cv-role-sep" aria-hidden="true">|</span><span class="sr-only">,</span> SOC &amp; GRC</span></p>
            <p class="intro-line">I build small security tools in Python, run a home SOC lab on Wazuh, and recently finished my M.S. in Cybersecurity Management at NSU.</p>
            <p class="intro-meta"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><span>Chantilly, VA<br>Open to SOC, GRC, and security analyst roles (DMV or relocation)</span></p>
            <div class="intro-links">
                <a class="cv-btn cv-btn-solid" href="{{ '/resume/' | relative_url }}">Resume</a>
                <a class="cv-btn" href="{{ '/Harshil_Modi_Resume.pdf' | relative_url }}" download>Download PDF</a>
                <span class="intro-break" aria-hidden="true"></span>
                <a class="link" href="#projects">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                    Projects
                </a>
                <a class="link" href="https://github.com/harshilmodi2910" target="_blank" rel="noopener noreferrer">
                    <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.33-1.3-1.69-1.3-1.69-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>
                    GitHub
                </a>
                <a class="link" href="{{ site.linkedin_url }}" target="_blank" rel="noopener noreferrer">
                    <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
                    LinkedIn
                </a>
                <a class="link" href="mailto:modi.harshil.2002@gmail.com">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                    Email
                </a>
            </div>
        </div>
        </div>
    </header>
</div>

<div class="cv cv-after-hero">

    <section class="cv-block" id="about" aria-labelledby="h-about">
        <h2 id="h-about">About</h2>
        <div class="cv-body">
            <p class="cv-lead">
                I started out in IT support at a printing company in Ahmedabad. Most of the job was fixing whatever broke that day. Later I spent about a year
                as a Python developer and then moved into a network analyst role at Way to Web, where I got more curious about why networks fail and how they get attacked.
            </p>
            <p>
                That curiosity is what brought me to the U.S. for my master's in Cybersecurity Management at Nova Southeastern University. My capstone team wrote
                an AI governance policy and compliance plan for a real travel company, and that project pulled me toward GRC more than I expected. I'm still
                figuring out exactly where I fit, but I like work that sits between the technical side and the policy side.
            </p>
            <p>
                Outside of class I build things to learn: a log analyzer, a port scanner, and a home SOC lab where I write up investigation scenarios. Longer term
                I want to work where cloud security, GRC, and AI security overlap.
            </p>
            <aside class="facts" aria-labelledby="h-facts">
                <h3 id="h-facts">Quick facts</h3>
                <ul>
                    <li><span class="fact-icon"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v5"/></svg></span><span>M.S. Cybersecurity Management, NSU</span></li>
                    <li><span class="fact-icon"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg></span><span>CompTIA Security+ · AWS Cloud Practitioner</span></li>
                    <li><span class="fact-icon"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span><span>Focus: SOC operations, GRC, AI governance</span></li>
                    <li><span class="fact-icon"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg></span><span>Python, Wazuh, Wireshark, Linux, AWS</span></li>
                    <li><span class="fact-icon"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></span><span>Chantilly, VA</span></li>
                </ul>
            </aside>
        </div>
    </section>

    <section class="cv-block" id="projects" aria-labelledby="h-projects">
        <h2 id="h-projects">Projects</h2>
        <div class="cv-body">
            {% for project in site.data.featured_projects %}
            <article class="cv-entry feature">
                {% if project.screenshots %}
                <a class="feature-media" href="{{ project.detailsUrl | relative_url }}" tabindex="-1" aria-hidden="true">
                    <img src="{{ project.screenshots[0] | relative_url }}" alt="" width="800" height="460">
                </a>
                {% endif %}
                <div>
                    <h3><a href="{{ project.detailsUrl | relative_url }}">{{ project.title }}</a></h3>
                    <p class="cv-text">{{ project.description }}</p>
                    <p class="cv-tech">{{ project.techStack | join: ', ' }}</p>
                    <div class="cv-links">
                        <a class="cv-link" href="{{ project.detailsUrl | relative_url }}">Write-up</a>
                        <a class="cv-link" href="{{ project.liveUrl }}" target="_blank" rel="noopener noreferrer">Source on GitHub</a>
                    </div>
                </div>
            </article>
            {% endfor %}

            {% assign others = site.projects | where_exp: "p", "p.featured != true" | sort: 'rank' %}
            <p class="cv-aside">
                Also:
                {% for project in others %}<a href="{{ project.url | relative_url }}">{{ project.title }}</a>{% unless forloop.last %}{% if forloop.rindex == 2 %}, and {% else %}, {% endif %}{% endunless %}{% endfor %}.
                <a href="{{ '/projects/' | relative_url }}">All projects</a>
            </p>
        </div>
    </section>

    <section class="cv-block" id="skills" aria-labelledby="h-skills">
        <h2 id="h-skills">Skills</h2>
        <div class="cv-body">
            {% include skill-icons.html %}
            <div class="skill-group">
                <h3>Security operations &amp; AppSec</h3>
                <ul class="skill-chips">
                    <li class="skill" style="--i:0"><svg class="skill-icon" aria-hidden="true"><use href="#si-pulse"/></svg>Wazuh SIEM</li>
                    <li class="skill" style="--i:1"><img class="skill-logo" src="{{ '/assets/skills/splunk.svg' | relative_url }}" alt="" width="16" height="16">Splunk</li>
                    <li class="skill" style="--i:2"><img class="skill-logo" src="{{ '/assets/skills/wireshark.svg' | relative_url }}" alt="" width="16" height="16">Wireshark</li>
                    <li class="skill" style="--i:3"><svg class="skill-icon" aria-hidden="true"><use href="#si-terminal"/></svg>tcpdump</li>
                    <li class="skill" style="--i:4"><svg class="skill-icon" aria-hidden="true"><use href="#si-radar"/></svg>Nessus</li>
                    <li class="skill" style="--i:5"><svg class="skill-icon" aria-hidden="true"><use href="#si-network"/></svg>Nmap</li>
                    <li class="skill" style="--i:6"><img class="skill-logo" src="{{ '/assets/skills/metasploit.svg' | relative_url }}" alt="" width="16" height="16">Metasploit</li>
                    <li class="skill" style="--i:7"><img class="skill-logo" src="{{ '/assets/skills/burpsuite.svg' | relative_url }}" alt="" width="16" height="16">Burp Suite</li>
                    <li class="skill" style="--i:8"><svg class="skill-icon" aria-hidden="true"><use href="#si-bug"/></svg>Nikto</li>
                    <li class="skill" style="--i:9"><svg class="skill-icon" aria-hidden="true"><use href="#si-crosshair"/></svg>MITRE ATT&amp;CK</li>
                    <li class="skill" style="--i:10"><svg class="skill-icon" aria-hidden="true"><use href="#si-flask"/></svg>Atomic Red Team</li>
                    <li class="skill" style="--i:11"><svg class="skill-icon" aria-hidden="true"><use href="#si-eye"/></svg>Sysmon</li>
                    <li class="skill" style="--i:12"><svg class="skill-icon" aria-hidden="true"><use href="#si-shield"/></svg>Secure SDLC</li>
                </ul>
            </div>
            <div class="skill-group">
                <h3>Cloud, identity &amp; networking</h3>
                <ul class="skill-chips">
                    <li class="skill" style="--i:13"><img class="skill-logo skill-logo-tile" src="{{ '/assets/skills/aws.svg' | relative_url }}" alt="" width="16" height="16">AWS (EC2, S3, IAM, VPC)</li>
                    <li class="skill" style="--i:14"><svg class="skill-icon" aria-hidden="true"><use href="#si-users"/></svg>Active Directory</li>
                    <li class="skill" style="--i:15"><img class="skill-logo" src="{{ '/assets/skills/azure.svg' | relative_url }}" alt="" width="16" height="16">Microsoft Entra ID</li>
                    <li class="skill" style="--i:16"><svg class="skill-icon" aria-hidden="true"><use href="#si-key"/></svg>IAM &amp; Least Privilege</li>
                    <li class="skill" style="--i:17"><svg class="skill-icon" aria-hidden="true"><use href="#si-layers"/></svg>TCP/IP &amp; OSI</li>
                    <li class="skill" style="--i:18"><svg class="skill-icon" aria-hidden="true"><use href="#si-globe"/></svg>DNS / DHCP / VPN</li>
                    <li class="skill" style="--i:19"><svg class="skill-icon" aria-hidden="true"><use href="#si-flame"/></svg>Firewalls &amp; Routing</li>
                    <li class="skill" style="--i:20"><img class="skill-logo" src="{{ '/assets/skills/linux.svg' | relative_url }}" alt="" width="16" height="16">Linux (Ubuntu, Kali)</li>
                    <li class="skill" style="--i:21"><img class="skill-logo" src="{{ '/assets/skills/windows.svg' | relative_url }}" alt="" width="16" height="16">Windows Server</li>
                    <li class="skill" style="--i:22"><img class="skill-logo" src="{{ '/assets/skills/virtualbox.svg' | relative_url }}" alt="" width="16" height="16">VirtualBox</li>
                    <li class="skill" style="--i:23"><svg class="skill-icon" aria-hidden="true"><use href="#si-lock"/></svg>PKI, TLS &amp; Crypto</li>
                </ul>
            </div>
            <div class="skill-group">
                <h3>Governance, risk &amp; compliance</h3>
                <ul class="skill-chips">
                    <li class="skill" style="--i:24"><svg class="skill-icon" aria-hidden="true"><use href="#si-scale"/></svg>NIST CSF</li>
                    <li class="skill" style="--i:25"><svg class="skill-icon" aria-hidden="true"><use href="#si-award"/></svg>ISO 27001</li>
                    <li class="skill" style="--i:26"><svg class="skill-icon" aria-hidden="true"><use href="#si-card"/></svg>PCI DSS</li>
                    <li class="skill" style="--i:27"><svg class="skill-icon" aria-hidden="true"><use href="#si-checklist"/></svg>CIS Benchmarks</li>
                    <li class="skill" style="--i:28"><svg class="skill-icon" aria-hidden="true"><use href="#si-audit"/></svg>IS Auditing</li>
                    <li class="skill" style="--i:29"><svg class="skill-icon" aria-hidden="true"><use href="#si-handshake"/></svg>Third-Party Risk</li>
                    <li class="skill" style="--i:30"><svg class="skill-icon" aria-hidden="true"><use href="#si-fileshield"/></svg>Security Policy</li>
                </ul>
            </div>
            <div class="skill-group">
                <h3>Development &amp; automation</h3>
                <ul class="skill-chips">
                    <li class="skill" style="--i:31"><img class="skill-logo" src="{{ '/assets/skills/python.svg' | relative_url }}" alt="" width="16" height="16">Python</li>
                    <li class="skill" style="--i:32"><img class="skill-logo skill-logo-tile" src="{{ '/assets/skills/django.svg' | relative_url }}" alt="" width="16" height="16">Django</li>
                    <li class="skill" style="--i:33"><img class="skill-logo skill-logo-tile" src="{{ '/assets/skills/flask.svg' | relative_url }}" alt="" width="16" height="16">Flask</li>
                    <li class="skill" style="--i:34"><img class="skill-logo" src="{{ '/assets/skills/postgresql.svg' | relative_url }}" alt="" width="16" height="16">PostgreSQL</li>
                    <li class="skill" style="--i:35"><img class="skill-logo skill-logo-tile" src="{{ '/assets/skills/mysql.svg' | relative_url }}" alt="" width="16" height="16">MySQL</li>
                    <li class="skill" style="--i:36"><img class="skill-logo" src="{{ '/assets/skills/mongodb.svg' | relative_url }}" alt="" width="16" height="16">MongoDB</li>
                    <li class="skill" style="--i:37"><img class="skill-logo skill-logo-tile" src="{{ '/assets/skills/bash.svg' | relative_url }}" alt="" width="16" height="16">Bash</li>
                    <li class="skill" style="--i:38"><img class="skill-logo" src="{{ '/assets/skills/powershell.svg' | relative_url }}" alt="" width="16" height="16">PowerShell</li>
                    <li class="skill" style="--i:39"><img class="skill-logo" src="{{ '/assets/skills/git.svg' | relative_url }}" alt="" width="16" height="16">Git</li>
                    <li class="skill" style="--i:40"><img class="skill-logo" src="{{ '/assets/skills/githubactions.svg' | relative_url }}" alt="" width="16" height="16">GitHub Actions</li>
                    <li class="skill" style="--i:41"><img class="skill-logo" src="{{ '/assets/skills/jira.svg' | relative_url }}" alt="" width="16" height="16">Jira Service Desk</li>
                </ul>
            </div>
        </div>
    </section>

    <section class="cv-block" id="certifications" aria-labelledby="h-certifications">
        <h2 id="h-certifications">Certifications</h2>
        <div class="cv-body">
            <article class="cv-entry cv-entry-tight has-logo">
                <div class="org-logo"><img src="{{ '/assets/logos/comptia.png' | relative_url }}" alt="CompTIA logo" width="44" height="10"></div>
                <div>
                    <div class="cv-entry-head">
                        <h3>CompTIA Security+ (SY0-701)</h3>
                        <span class="cv-date">Issued Sep 2026</span>
                    </div>
                    <p class="cv-org">CompTIA</p>
                </div>
            </article>
            <article class="cv-entry cv-entry-tight has-logo">
                <div class="org-logo"><img src="{{ '/assets/logos/aws.png' | relative_url }}" alt="Amazon Web Services logo" width="44" height="27"></div>
                <div>
                    <div class="cv-entry-head">
                        <h3>AWS Certified Cloud Practitioner (CLF-C02)</h3>
                        <span class="cv-date">Issued Oct 2026</span>
                    </div>
                    <p class="cv-org">Amazon Web Services</p>
                </div>
            </article>
            <article class="cv-entry cv-entry-tight has-logo">
                <div class="org-logo" aria-hidden="true"><span class="org-logo-mono">CB</span></div>
                <div>
                    <h3>Hands-On Security Labs: SQL Injection &amp; Wireshark Packet Filtering</h3>
                    <p class="cv-org">Cyberbit Cyber Range</p>
                </div>
            </article>
        </div>
    </section>

    <section class="cv-block" id="experience" aria-labelledby="h-experience">
        <h2 id="h-experience">Experience</h2>
        <div class="cv-body">

            <article class="cv-entry has-logo">
                <div class="org-logo" aria-hidden="true"><span class="org-logo-mono">W2W</span></div>
                <div>
                    <div class="cv-entry-head">
                        <h3>Network Analyst</h3>
                        <span class="cv-date">Apr 2024 – Jan 2025</span>
                    </div>
                    <p class="cv-org">Way to Web Pvt. Ltd · Ahmedabad, India</p>
                    <ul class="cv-list">
                        <li>Monitored traffic with Wireshark and tcpdump, triaging 200+ weekly firewall alerts to identify and contain suspicious activity</li>
                        <li>Ran monthly Nmap and Nessus scans across 3 internal subnets (50+ endpoints), tracking remediation of unpatched systems</li>
                        <li>Analyzed system, firewall, and server logs for unauthorized access and anomalies, mapping recurring activity to MITRE ATT&amp;CK</li>
                        <li>Managed Active Directory accounts, ACLs, and least-privilege permissions for 50 employees; ran pre-deployment Burp Suite checks</li>
                        <li>Automated network configuration backups in Python and resolved 15+ weekly Tier 1/2 tickets (DHCP, DNS, VPN) within SLA</li>
                    </ul>
                </div>
            </article>

            <article class="cv-entry has-logo">
                <div class="org-logo" aria-hidden="true"><span class="org-logo-mono">W2W</span></div>
                <div>
                    <div class="cv-entry-head">
                        <h3>Python Developer</h3>
                        <span class="cv-date">Feb 2023 – Apr 2024</span>
                    </div>
                    <p class="cv-org">Way to Web Pvt. Ltd · Ahmedabad, India</p>
                    <ul class="cv-list">
                        <li>Built backend architecture and RESTful APIs for 4 client web apps in Python, Django, and Flask with input sanitization and secure data handling</li>
                        <li>Inspected HTTP request/response flows with Wireshark during API integration to validate secure data transmission</li>
                        <li>Designed and optimized schemas across MySQL, PostgreSQL, and MongoDB with indexed queries for integrity and speed</li>
                        <li>Diagnosed and fixed 5–10 software and deployment bugs weekly in an agile workflow</li>
                    </ul>
                </div>
            </article>

            <article class="cv-entry has-logo">
                <div class="org-logo" aria-hidden="true"><span class="org-logo-mono">MPP</span></div>
                <div>
                    <div class="cv-entry-head">
                        <h3>IT Support Intern</h3>
                        <span class="cv-date">Mar 2022 – Jan 2023</span>
                    </div>
                    <p class="cv-org">Matangi Printing Press Pvt. Ltd. · Ahmedabad, India</p>
                    <ul class="cv-list">
                        <li>Deployed workstations, network printers, and baseline firewall/router settings; applied OS patches and security hotfixes</li>
                        <li>Administered user accounts, permissions, and secure email configuration in Microsoft 365</li>
                        <li>Provided helpdesk support for hardware, software, and LAN issues, and kept IT asset inventory and license records current</li>
                    </ul>
                </div>
            </article>

        </div>
    </section>

    <section class="cv-block" id="education" aria-labelledby="h-education">
        <h2 id="h-education">Education</h2>
        <div class="cv-body">
            <article class="cv-entry has-logo">
                <div class="org-logo"><img src="{{ '/assets/logos/nsu.png' | relative_url }}" alt="Nova Southeastern University seal" width="28" height="28"></div>
                <div>
                    <div class="cv-entry-head">
                        <h3>M.S. Cybersecurity Management</h3>
                        <span class="cv-date">Jan 2025 to Dec 2026</span>
                    </div>
                    <p class="cv-org">Nova Southeastern University · Fort Lauderdale, FL</p>
                    <p class="cv-note">GPA 3.67</p>
                    <p class="cv-callout"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M4 10h16"/><path d="M12 3 4 7v3h16V7z"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8"/></svg><span>NSU is designated by the NSA as a National Center of Academic Excellence in Cyber Defense <span class="nowrap">(CAE-CD)</span> and Cyber Research <span class="nowrap">(CAE-R)</span>.</span></p>
                    <p class="cv-text"><strong>Relevant coursework:</strong><br>Information Security Governance · Information System Auditing · Information Security Operations Management · Telecommunications and Computer Networking · Ethics in Computing</p>
                    <p class="cv-text"><strong>Capstone:</strong> Governing AI in Tourism: Information Security Policy Development and Compliance Plan for Collette Travel. I worked on scope, risk management, the recommended solution, and cost planning with a real business advisor.</p>
                    <p class="cv-text"><strong>Activities:</strong> Member, NSU_eHACKERs Cybersecurity Student Club</p>
                </div>
            </article>
            <article class="cv-entry has-logo">
                <div class="org-logo"><img src="{{ '/assets/logos/gtu.png' | relative_url }}" alt="Gujarat Technological University logo" width="23" height="28"></div>
                <div>
                    <div class="cv-entry-head">
                        <h3>B.E. Computer Engineering</h3>
                        <span class="cv-date">2020 to 2024</span>
                    </div>
                    <p class="cv-org">Gujarat Technological University, India</p>
                    <p class="cv-text">Foundation in programming, networking, operating systems, and databases.</p>
                </div>
            </article>
        </div>
    </section>

</div>
