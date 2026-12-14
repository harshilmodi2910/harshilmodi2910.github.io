---
layout: default
ribbons: true
loader: true
title: "Cybersecurity Analyst Portfolio"
description: "Harshil Modi, cybersecurity graduate (MS Cybersecurity Management, Nova Southeastern University) with hands-on experience in network monitoring, vulnerability scanning, SIEM detection, and GRC. CompTIA Security+ and AWS Cloud Practitioner."
scripts: |
  <script type="importmap">{"imports": {"three": "/assets/three/three.module.js"}}</script>
  <script type="module">
    // (plain paths: Jekyll does not run Liquid inside front matter; the site is served from the domain root)
    // The page loader: the 3D shield turns while the page loads (assets/js/loader.js closes it)
    // A static import, so the page's load event waits for three.js and the shield is
    // ready to turn as soon as the page is
    import { mountShield } from '/assets/js/shield3d.js?v=16';
    const el = document.getElementById('loader-shield');
    if (el) el._shield = mountShield(el, { shapes: '/assets/3d/cyber-security-shapes.json', spin: true, label: 'Loading' });
  </script>
  <script type="module">
    // The intro portrait hatches from a 3D egg (the flat SVG egg in the page is the fallback)
    const blob = document.querySelector('.photo-blob.is-egg');
    if (blob) {
      import('/assets/js/egg3d.js?v=5').then(({ mountEgg }) => {
        if (blob.classList.contains('is-egg') && !blob.classList.contains('is-hatching')) blob._egg3d = mountEgg(blob);
      }).catch(() => {});
    }
  </script>
  <script src="/assets/js/binary-field.js?v=3" defer></script>
  <script src="/assets/js/terminal.js?v=2" defer></script>
---

<div class="hero">
    <header class="intro">
        <div class="intro-main">
        <div class="photo-blob">
            <!-- A violet organic shape morphs slowly behind the portrait. The portrait is
                 clipped only below the shape's middle, so the head rises above the shape
                 and the cut-out's bottom edge follows its curve. One SVG, one timeline. -->
            <svg class="intro-photo photo-frame" viewBox="0 0 100 100" role="img" aria-label="Harshil Modi">
                <defs>
                    <path id="photo-blob-shape" d="M50 21C59.72 20.94 72.93 24.16 79.34 30.66C85.76 37.16 88.79 50.51 88.5 60C88.21 69.49 83.99 80.99 77.58 87.58C71.16 94.16 59.37 99.32 50 99.5C40.63 99.68 27.7 95.22 21.36 88.64C15.03 82.05 12.06 69.6 12 60C11.94 50.4 14.68 37.51 21.01 31.01C27.34 24.51 40.28 21.06 50 21Z">
                        <animate attributeName="d" dur="16s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1" values="M50 21C59.72 20.94 72.93 24.16 79.34 30.66C85.76 37.16 88.79 50.51 88.5 60C88.21 69.49 83.99 80.99 77.58 87.58C71.16 94.16 59.37 99.32 50 99.5C40.63 99.68 27.7 95.22 21.36 88.64C15.03 82.05 12.06 69.6 12 60C11.94 50.4 14.68 37.51 21.01 31.01C27.34 24.51 40.28 21.06 50 21Z;M52.12 19.56C61.36 19.98 72.97 26.48 79.35 33.57C85.74 40.66 91.1 53.01 90.44 62.12C89.79 71.23 82.5 82.18 75.43 88.24C68.35 94.29 57.36 98.53 47.99 98.45C38.61 98.37 25.4 94.52 19.16 87.77C12.92 81.02 9.76 67.39 10.55 57.93C11.34 48.47 16.98 37.41 23.9 31.02C30.83 24.62 42.88 19.13 52.12 19.56Z;M48.67 22.02C58.21 21.57 71.24 23.91 77.96 30.01C84.68 36.12 88.7 49.04 88.98 58.64C89.25 68.24 85.89 80.81 79.62 87.62C73.35 94.43 60.69 99.39 51.38 99.48C42.07 99.57 30.8 94.5 23.74 88.16C16.68 81.82 9.52 70.67 9.02 61.43C8.53 52.19 14.14 39.29 20.75 32.72C27.35 26.15 39.14 22.47 48.67 22.02Z;M51.4 20.02C60.81 20.71 71.48 26.84 78.16 33.74C84.84 40.65 91.73 52.32 91.47 61.45C91.21 70.58 83.73 82.43 76.6 88.52C69.46 94.61 57.98 98.18 48.67 97.98C39.37 97.77 27.02 93.84 20.75 87.28C14.47 80.72 10.87 68.24 11.02 58.64C11.18 49.03 14.97 36.08 21.7 29.65C28.43 23.21 41.99 19.34 51.4 20.02Z;M50 21C59.72 20.94 72.93 24.16 79.34 30.66C85.76 37.16 88.79 50.51 88.5 60C88.21 69.49 83.99 80.99 77.58 87.58C71.16 94.16 59.37 99.32 50 99.5C40.63 99.68 27.7 95.22 21.36 88.64C15.03 82.05 12.06 69.6 12 60C11.94 50.4 14.68 37.51 21.01 31.01C27.34 24.51 40.28 21.06 50 21Z"/>
                    </path>
                    <linearGradient id="photo-blob-fill" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" class="photo-blob-stop-a"/>
                        <stop offset="1" class="photo-blob-stop-b"/>
                    </linearGradient>
                    <filter id="photo-blob-blur" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="5"/>
                    </filter>
                    <clipPath id="photo-portrait-clip" clipPathUnits="userSpaceOnUse">
                        <rect x="-10" y="-10" width="120" height="70"/>
                        <use href="#photo-blob-shape"/>
                    </clipPath>
                </defs>
                <use href="#photo-blob-shape" class="photo-blob-glow" filter="url(#photo-blob-blur)"/>
                <use href="#photo-blob-shape" class="photo-blob-shape" fill="url(#photo-blob-fill)"/>
                <image href="{{ '/photos/harshil-portrait.webp' | relative_url }}?v=3" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid meet" clip-path="url(#photo-portrait-clip)"/>
            </svg>
            <!-- Hatching egg: when the page opens the egg wobbles, cracks along a zigzag,
                 the top shell flies off and the portrait pops up out of the bottom half.
                 Drawn in the same 0-100 box as the portrait so the two line up. The script
                 below hides the portrait only once it knows the hatch will run (so with no
                 JS, or with reduced motion, the portrait just shows) and removes the egg after. -->
            <svg class="egg-hatch" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
                <defs>
                    <radialGradient id="egg-shell-fill" cx="0.38" cy="0.32" r="0.8">
                        <stop offset="0" stop-color="#fffdf8"/>
                        <stop offset="0.55" stop-color="#f1ebf9"/>
                        <stop offset="1" stop-color="#c9bce4"/>
                    </radialGradient>
                    <radialGradient id="egg-flash-fill">
                        <stop offset="0" stop-color="#ffffff" stop-opacity="1"/>
                        <stop offset="0.4" stop-color="#c4b5fd" stop-opacity="0.8"/>
                        <stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/>
                    </radialGradient>
                    <path id="egg-outline" d="M50 18C68 18 82 44 82 66C82 84 68 96 50 96C32 96 18 84 18 66C18 44 32 18 50 18Z"/>
                    <clipPath id="egg-clip-top"><polygon points="0,0 100,0 100,57 82,57 75,61 68,53 61,60 54,52 47,61 40,53 33,62 26,54 18,60 0,60"/></clipPath>
                    <clipPath id="egg-clip-bottom"><polygon points="0,60 18,60 26,54 33,62 40,53 47,61 54,52 61,60 68,53 75,61 82,57 100,57 100,100 0,100"/></clipPath>
                    <g id="egg-shell">
                        <use href="#egg-outline" fill="url(#egg-shell-fill)" stroke="rgba(139,92,246,0.45)" stroke-width="0.6"/>
                        <g class="egg-spots" fill="#8b5cf6">
                            <ellipse cx="38" cy="36" rx="2.2" ry="1.6"/>
                            <ellipse cx="62" cy="31" rx="1.4" ry="1.1"/>
                            <ellipse cx="66" cy="47" rx="2.6" ry="1.9"/>
                            <ellipse cx="30" cy="52" rx="1.5" ry="1.2"/>
                            <ellipse cx="48" cy="44" rx="1.1" ry="0.9"/>
                            <ellipse cx="36" cy="76" rx="2.4" ry="1.7"/>
                            <ellipse cx="64" cy="72" rx="1.6" ry="1.2"/>
                            <ellipse cx="52" cy="86" rx="1.9" ry="1.3"/>
                            <ellipse cx="72" cy="62" rx="1.2" ry="1"/>
                        </g>
                        <ellipse cx="38" cy="34" rx="6" ry="10" fill="#ffffff" opacity="0.55" transform="rotate(-24 38 34)"/>
                    </g>
                </defs>
                <ellipse class="egg-shadow" cx="50" cy="97" rx="24" ry="2.6"/>
                <g class="egg-body">
                    <g class="egg-bottom"><use href="#egg-shell" clip-path="url(#egg-clip-bottom)"/></g>
                    <g class="egg-top"><use href="#egg-shell" clip-path="url(#egg-clip-top)"/></g>
                    <polyline class="egg-crack" pathLength="1" points="18,60 26,54 33,62 40,53 47,61 54,52 61,60 68,53 75,61 82,57"/>
                </g>
                <circle class="egg-flash" cx="50" cy="57" r="22" fill="url(#egg-flash-fill)"/>
                <g class="egg-shards" fill="#efe8fa" stroke="rgba(139,92,246,0.5)" stroke-width="0.3">
                    <polygon style="--dx:-34px; --dy:-26px; --r:-160deg" points="26,54 30,57 25,59"/>
                    <polygon style="--dx:-22px; --dy:-40px; --r:120deg" points="40,53 43,57 38,57"/>
                    <polygon style="--dx:-6px; --dy:-46px; --r:-90deg" points="47,58 50,55 51,60"/>
                    <polygon style="--dx:14px; --dy:-44px; --r:200deg" points="54,52 57,56 53,57"/>
                    <polygon style="--dx:28px; --dy:-34px; --r:-140deg" points="68,53 71,57 66,57"/>
                    <polygon style="--dx:36px; --dy:-18px; --r:170deg" points="75,59 79,58 77,62"/>
                </g>
            </svg>
            <script>
            (function () {
                var blob = document.currentScript.parentNode;
                var egg = blob.querySelector('.egg-hatch');
                if (!egg) return;
                if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { egg.remove(); return; }
                blob.classList.add('is-egg');
                var started = false;
                function hatch() {
                    if (started) return;
                    started = true;
                    // the 3D egg, once it has drawn; else the flat one
                    var egg3d = blob._egg3d;
                    if (egg3d && egg3d.ready) { egg3d.play(); return; }
                    if (egg3d) egg3d.dispose();
                    blob.classList.remove('is-egg3d');
                    blob.classList.add('is-hatching');
                    setTimeout(function () {
                        blob.classList.remove('is-egg', 'is-hatching');
                        egg.remove();
                    }, 2400);
                }
                // hatch as the page loader lifts; with no loader, as soon as the page is shown
                if (document.documentElement.classList.contains('is-loading')) {
                    document.addEventListener('loader:done', function () { setTimeout(hatch, 250); }, { once: true });
                    setTimeout(hatch, 6500); // the loader's own failsafe opens the page at 6s
                } else {
                    requestAnimationFrame(function () { setTimeout(hatch, 300); });
                }
            })();
            </script>
        </div>
        <div class="intro-text">
            <div class="term" id="intro-term">
                <div class="term-bar" aria-hidden="true">
                    <span class="term-dots"><i></i><i></i><i></i></span>
                    <span class="term-title">harshil@soc-lab: ~</span>
                    <span class="term-status"><i></i>secure session</span>
                </div>
                <div class="term-body">
                    <p class="term-line term-in" aria-hidden="true"><span class="term-prompt"><span class="term-user">harshil@soc-lab</span>:<span class="term-path">~</span>$</span> <span class="term-cmd">whoami</span></p>
                    <h1 class="term-line cv-name intro-name">Harshil <span class="ital">Modi</span></h1>
                    <p class="term-line term-in" aria-hidden="true"><span class="term-prompt"><span class="term-user">harshil@soc-lab</span>:<span class="term-path">~</span>$</span> <span class="term-cmd">cat role.txt</span></p>
                    <p class="term-line cv-role"><span class="sr-only">Cybersecurity Analyst</span><span class="role-glitch" aria-hidden="true">Cybersecurity Analyst</span> <span class="nowrap"><span class="cv-role-sep" aria-hidden="true">|</span><span class="sr-only">,</span> SOC &amp; GRC</span></p>
                    <p class="term-line term-in" aria-hidden="true"><span class="term-prompt"><span class="term-user">harshil@soc-lab</span>:<span class="term-path">~</span>$</span> <span class="term-cmd">cat about.txt</span></p>
                    <p class="term-line intro-line">I build small security tools in Python, run a home SOC lab on Wazuh, and recently finished my M.S. in Cybersecurity Management at NSU.</p>
                    <p class="term-line term-in" aria-hidden="true"><span class="term-prompt"><span class="term-user">harshil@soc-lab</span>:<span class="term-path">~</span>$</span> <span class="term-cmd">./status --all</span></p>
                    <p class="term-line intro-meta"><span class="term-ok" aria-hidden="true">[+]</span><span>Chantilly, VA</span></p>
                    <p class="term-line intro-meta"><span class="term-ok" aria-hidden="true">[+]</span><span>Open to SOC, GRC, and security analyst roles (DMV or relocation)</span></p>
                    <p class="term-line term-in term-last" aria-hidden="true"><span class="term-prompt"><span class="term-user">harshil@soc-lab</span>:<span class="term-path">~</span>$</span> <span class="term-caret"></span></p>
                </div>
            </div>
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
