---
layout: default
description: "Harshil Modi, cybersecurity graduate (MS Cybersecurity Management, Nova Southeastern University) with hands-on experience in network monitoring, vulnerability scanning, SIEM detection, and GRC. CompTIA Security+ and AWS Cloud Practitioner."
scripts: |
  <script src="/assets/js/topology.js?v=1" defer></script>
---

{% assign sec = site.data.certifications.certifications | where: "short", "CompTIA Security+" | first %}
{% assign aws = site.data.certifications.certifications | where: "short", "AWS Cloud Practitioner" | first %}
{% assign lab = site.data.home_featured | where: "id", "A-01" | first %}
{% assign cis = site.data.home_featured | where: "id", "A-02" | first %}
{% assign tools = site.data.home_featured | where: "group", "python-tools" %}
<div class="cv topo">

    <header class="topo-intro">
        <img class="topo-face" src="{{ '/photos/harshil-portrait.webp' | relative_url }}?v=7" alt="Harshil Modi" width="1100" height="1100" decoding="async">
        <div>
            <h1>Harshil Modi</h1>
            <p class="topo-role">Cybersecurity Analyst | SOC &amp; GRC</p>
            <p class="topo-bio">I build security automation tools in Python, run a home SOC lab on Wazuh, and recently finished my M.S. in Cybersecurity Management at NSU.</p>
        </div>
        <div class="intro-links">
            <a class="cv-btn cv-btn-solid intro-resume" href="{{ '/Harshil_Modi_Resume.pdf' | relative_url }}" target="_blank" rel="noopener">View Resume</a>
            <a class="intro-icon" href="https://github.com/harshilmodi2910" target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-tip="GitHub"> <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.33-1.3-1.69-1.3-1.69-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg></a>
            <a class="intro-icon" href="{{ site.linkedin_url }}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-tip="LinkedIn"> <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></a>
            <a class="intro-icon" href="mailto:modi.harshil.2002@gmail.com" aria-label="Email" data-tip="Email"> <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a>
        </div>
    </header>

    <!-- The map: buttons on a stage, joined by SVG lines (positions are percentages, set in
         style.css as --x / --y and repeated in the lines). Picking a node opens its panel
         (assets/js/topology.js). The panels are <details>: on phones the stage is hidden
         and they work as an accordion, with or without JavaScript. -->
    <section class="topo-map" id="map" aria-label="Map of my work">
        <div class="stage">
            <div class="zone zone-l" aria-hidden="true"><span>artifacts</span></div>
            <div class="zone zone-r" aria-hidden="true"><span>background</span></div>
            <svg class="edges" aria-hidden="true">
                <line data-edge="lab" x1="50%" y1="52%" x2="18%" y2="21%"/>
                <line data-edge="cis" x1="50%" y1="52%" x2="18%" y2="52%"/>
                <line data-edge="tools" x1="50%" y1="52%" x2="18%" y2="83%"/>
                <line data-edge="exp" x1="50%" y1="52%" x2="82%" y2="36%"/>
                <line data-edge="cred" x1="50%" y1="52%" x2="82%" y2="68%"/>
            </svg>
                <button class="node node-me" type="button" data-node="me" aria-controls="panel-me" aria-pressed="true"><img src="{{ '/photos/harshil-portrait.webp' | relative_url }}?v=7" alt="" width="1100" height="1100" fetchpriority="high" decoding="async"><b>Harshil Modi</b><span class="node-id">N-00</span></button>
                <button class="node n-lab" type="button" data-node="lab" aria-controls="panel-lab" aria-pressed="false"><span class="node-id">{{ lab.id }}</span><b>Wazuh SOC Lab</b><span class="node-sub">5 scenarios, ATT&amp;CK</span></button>
                <button class="node n-cis" type="button" data-node="cis" aria-controls="panel-cis" aria-pressed="false"><span class="node-id">{{ cis.id }}</span><b>compliance-checker</b><span class="node-sub">12 CIS checks, 37 tests</span></button>
                <button class="node n-tools" type="button" data-node="tools" aria-controls="panel-tools" aria-pressed="false"><span class="node-id">A-03 to A-05</span><b>Python Security Tools</b><span class="node-sub">LogSentry, Phishing Analyzer, ReconPy</span></button>
                <button class="node n-exp" type="button" data-node="exp" aria-controls="panel-exp" aria-pressed="false"><span class="node-id">E-01</span><b>Experience</b><span class="node-sub">AD, IAM, networking</span></button>
                <button class="node n-cred" type="button" data-node="cred" aria-controls="panel-cred" aria-pressed="false"><span class="node-id">C-01</span><b>Credentials</b><span class="node-sub">Security+, AWS CCP, M.S.</span></button>
        </div>

        <div class="inspector" aria-live="polite">
                <details class="panel" id="panel-me" name="inspector" open>
                    <summary><span class="node-id">N-00</span><span>Status</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
                    <div class="panel-body">
                        <p class="node-id panel-id">N-00</p>
                        <h2>Status</h2>
                        <dl class="status-list">
                            <div><dt>Open to</dt><dd>SOC, GRC, and security analyst roles</dd></div>
                            <div><dt>Location</dt><dd>Chantilly, VA (DMV or relocation)</dd></div>
                            <div><dt>Home lab</dt><dd>Running Wazuh and Sysmon</dd></div>
                        </dl>
                        <p class="panel-hint">Pick a node to see what is behind it.</p>
                    </div>
                </details>
                <details class="panel" id="panel-lab" name="inspector">
                    <summary><span class="node-id">{{ lab.id }}</span><span>{{ lab.title }}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
                    <div class="panel-body">
                        <p class="node-id panel-id">{{ lab.id }}</p>
                        <h2>{{ lab.title }}</h2>
                        <p>{{ lab.brief }}</p>
                        <dl class="readings">{% for m in lab.metrics %}<div><dt>{{ m.of }}</dt><dd>{{ m.n }}</dd></div>{% endfor %}</dl>
                        <ul class="tag-chips" aria-label="Tools">{% for t in lab.tags %}<li>{{ t }}</li>{% endfor %}</ul>
                        <p class="project-links"><a href="{{ lab.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ lab.title }} repo">Repo</a><a href="{{ lab.writeup | relative_url }}" aria-label="{{ lab.title }} write-up">Write-up</a></p>
                    </div>
                </details>
                <details class="panel" id="panel-cis" name="inspector">
                    <summary><span class="node-id">{{ cis.id }}</span><span>{{ cis.title }}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
                    <div class="panel-body">
                        <p class="node-id panel-id">{{ cis.id }}</p>
                        <h2>{{ cis.title }}</h2>
                        <p>{{ cis.brief }}</p>
                        <dl class="readings">{% for m in cis.metrics %}<div><dt>{{ m.of }}</dt><dd>{{ m.n }}</dd></div>{% endfor %}</dl>
                        <ul class="tag-chips" aria-label="Tools">{% for t in cis.tags %}<li>{{ t }}</li>{% endfor %}</ul>
                        <p class="project-links"><a href="{{ cis.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ cis.title }} repo">Repo</a><a href="{{ cis.writeup | relative_url }}" aria-label="{{ cis.title }} write-up">Write-up</a></p>
                    </div>
                </details>
                <details class="panel" id="panel-tools" name="inspector">
                    <summary><span class="node-id">A-03 to A-05</span><span>Python Security Tools</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
                    <div class="panel-body">
                        <p class="node-id panel-id">A-03 to A-05</p>
                        <h2>Python Security Tools</h2>
                        <ul class="panel-list">{% for t in tools %}
                            <li><h3>{{ t.title }}</h3><p>{{ t.brief }}</p><p class="project-links"><a href="{{ t.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ t.title }} repo">Repo</a><a href="{{ t.writeup | relative_url }}" aria-label="{{ t.title }} write-up">Write-up</a></p></li>{% endfor %}
                        </ul>
                    </div>
                </details>
                <details class="panel" id="panel-exp" name="inspector">
                    <summary><span class="node-id">E-01</span><span>Experience</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
                    <div class="panel-body">
                        <p class="node-id panel-id">E-01</p>
                        <h2>Experience</h2>
                        <p>Network analyst, Python developer, and IT support, Mar 2022 to Jan 2025.</p>
                        <dl class="readings"><div><dt>firewall alerts triaged a week</dt><dd>200+</dd></div><div><dt>people supported in Active Directory</dt><dd>~50</dd></div><div><dt>subnets scanned monthly</dt><dd>3</dd></div></dl>
                        <ul class="tag-chips" aria-label="Areas"><li>Active Directory</li><li>IAM</li><li>Networking</li><li>Nessus</li><li>Wireshark</li></ul>
                        <p class="project-links"><a href="#experience">Roles</a><a href="{{ '/experience/' | relative_url }}">Full history</a></p>
                    </div>
                </details>
                <details class="panel" id="panel-cred" name="inspector">
                    <summary><span class="node-id">C-01</span><span>Credentials</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
                    <div class="panel-body">
                        <p class="node-id panel-id">C-01</p>
                        <h2>Credentials</h2>
                        <ul class="panel-list">
                            <li><h3>CompTIA Security+</h3><p>{{ sec.date }}</p><p class="project-links"><a href="{{ sec.verify_url }}" target="_blank" rel="noopener noreferrer" aria-label="CompTIA Security+, verify on {{ sec.verify_site }}">Verify</a></p></li>
                            <li><h3>AWS Certified Cloud Practitioner</h3><p>{{ aws.date }}</p><p class="project-links"><a href="{{ aws.verify_url }}" target="_blank" rel="noopener noreferrer" aria-label="AWS Certified Cloud Practitioner, verify on {{ aws.verify_site }}">Verify</a></p></li>
                            <li><h3>M.S. Cybersecurity Management</h3><p>Nova Southeastern University, Dec 2026. GPA 3.67.</p><p class="project-links"><a href="{{ '/experience/' | relative_url }}#education">Education</a></p></li>
                        </ul>
                    </div>
                </details>
        </div>
    </section>

    <section class="cv-block" id="projects" aria-labelledby="h-projects">
        <h2 id="h-projects">Artifacts</h2>
        <ul class="register">
            {% for item in site.data.home_featured %}
            <li>
                <p class="node-id">{{ item.id }}</p>
                <div>
                    <h3><a href="{{ item.writeup | relative_url }}">{{ item.title }}</a></h3>
                    <p class="reg-text">{{ item.summary }}</p>
                    <ul class="tag-chips" aria-label="Tools">{% for tag in item.tags %}<li>{{ tag }}</li>{% endfor %}</ul>
                    {% if item.findings %}
                    <details class="evidence">
                        <summary>{{ item.findings_label }}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
                        {% if item.exhibit %}
                        <figure class="exhibit">
                            <a href="{{ item.exhibit | relative_url }}" target="_blank" rel="noopener"><img src="{{ item.exhibit | relative_url }}" alt="{{ item.exhibit_alt }}" width="1890" height="638" loading="lazy" decoding="async"></a>
                            <figcaption>{{ item.exhibit_caption }}</figcaption>
                        </figure>
                        {% endif %}
                        <ul class="finding-list">
                            {% for f in item.findings %}<li><span class="finding-id">{{ f.id }}</span><span>{{ f.what }}</span><span class="status{% if f.ok %} is-ok{% endif %}">{{ f.status }}</span></li>
                            {% endfor %}
                        </ul>
                    </details>
                    {% endif %}
                </div>
                <p class="project-links"><a href="{{ item.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ item.title }} repo">Repo</a><a href="{{ item.writeup | relative_url }}" aria-label="{{ item.title }} write-up">Write-up</a></p>
            </li>
            {% endfor %}
        </ul>
        <p class="cv-aside"><a href="{{ '/projects/' | relative_url }}">All projects</a></p>
    </section>

    <section class="cv-block" id="skills" aria-labelledby="h-skills">
        <h2 id="h-skills">Capabilities Matrix</h2>
        <div class="matrix">
            {% for col in site.data.skill_columns %}
            <div>
                <h3>{{ col.title }}</h3>
                <ul class="matrix-tools">{% for item in col.items %}<li>{{ item }}</li>{% endfor %}</ul>
                <ul class="matrix-proof" aria-label="Where I used them">{% for e in col.evidence %}<li>{{ e }}</li>{% endfor %}</ul>
            </div>
            {% endfor %}
        </div>
        <p class="cv-aside"><a href="{{ '/skills/' | relative_url }}">All skills, certifications and training</a></p>
    </section>

    <section class="cv-block" id="experience" aria-labelledby="h-experience">
        <h2 id="h-experience">Experience</h2>
        <ul class="roles">
            {% for job in site.data.experience %}
            <li>
                <p class="role-date">{{ job.dates }}</p>
                <div><h3>{{ job.title }}</h3><p class="cv-org">{{ job.org }}</p></div>
                <ul class="cv-list">{% for h in job.highlights %}<li>{{ h }}</li>{% endfor %}</ul>
            </li>
            {% endfor %}
            {% for school in site.data.education %}
            <li>
                <p class="role-date">{{ school.dates }}</p>
                <div><h3>{% if school.link %}<a href="{{ school.link | relative_url }}">{{ school.title }}</a>{% else %}{{ school.title }}{% endif %}</h3><p class="cv-org">{{ school.org }}</p></div>
                <ul class="cv-list">{% for h in school.highlights %}<li>{{ h }}</li>{% endfor %}</ul>
            </li>
            {% endfor %}
        </ul>
        <p class="cv-aside"><a href="{{ '/experience/' | relative_url }}">Full experience and education</a></p>
    </section>

    <section class="cv-block" id="about" aria-labelledby="h-about">
        <h2 id="h-about">About</h2>
        <div class="about-cols">
            <p>
                I started out in IT support at a printing company in Ahmedabad, where most of the job was fixing whatever broke that day. After about a year
                as a Python developer I moved into a network analyst role, and got more curious about why networks fail and how they get attacked.
            </p>
            <p>
                That curiosity brought me to the U.S. for my master's at Nova Southeastern University, where a capstone on AI governance pulled me toward GRC
                more than I expected. Longer term, I want to work where cloud security, GRC, and AI security overlap.
            </p>
        </div>
    </section>

    <section class="cv-block" id="contact" aria-labelledby="h-contact">
        <h2 id="h-contact">Contact</h2>
        <div class="contact-row">
            <p>Open to SOC, GRC, and security analyst roles.</p>
            <div class="contact-actions">
                <a class="cv-btn cv-btn-solid" href="mailto:{{ site.email }}">Email</a>
                <a class="cv-btn" href="{{ site.linkedin_url }}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a class="cv-btn" href="https://github.com/{{ site.github_username }}" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a class="cv-btn" href="{{ '/Harshil_Modi_Resume.pdf' | relative_url }}" download>Resume (PDF)</a>
            </div>
        </div>
    </section>

</div>
