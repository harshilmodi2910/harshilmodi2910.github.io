---
layout: default
description: "Harshil Modi, cybersecurity graduate (MS Cybersecurity Management, Nova Southeastern University) with hands-on experience in network monitoring, vulnerability scanning, SIEM detection, and GRC. CompTIA Security+ and AWS Cloud Practitioner."
---

{% assign sec = site.data.certifications.certifications | where: "short", "CompTIA Security+" | first %}
{% assign aws = site.data.certifications.certifications | where: "short", "AWS Cloud Practitioner" | first %}
<!-- Tables carry explicit roles because on phones the rows are laid out as blocks
     (style.css), which would otherwise hide the table from screen readers. -->
<div class="cv sheet">

    <header class="sheet-head">
        <div class="ident">
            <img class="ident-photo" src="{{ '/photos/harshil-portrait.webp' | relative_url }}?v=7" alt="Harshil Modi" width="1100" height="1100" fetchpriority="high" decoding="async">
            <div>
                <h1>Harshil Modi</h1>
                <p class="ident-role">Cybersecurity Analyst | SOC &amp; GRC</p>
            </div>
            <p class="ident-line">I build security automation tools in Python, run a home SOC lab on Wazuh, and recently finished my M.S. in Cybersecurity Management at NSU.</p>
            <div class="intro-links">
                <a class="cv-btn cv-btn-solid intro-resume" href="{{ '/Harshil_Modi_Resume.pdf' | relative_url }}" target="_blank" rel="noopener">View Resume</a>
                <a class="intro-icon" href="https://github.com/harshilmodi2910" target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-tip="GitHub"> <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.33-1.3-1.69-1.3-1.69-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg></a>
                <a class="intro-icon" href="{{ site.linkedin_url }}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-tip="LinkedIn"> <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></a>
                <a class="intro-icon" href="mailto:modi.harshil.2002@gmail.com" aria-label="Email" data-tip="Email"> <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a>
            </div>
        </div>
        <dl class="spec">
            <div><dt>Role</dt><dd>SOC &amp; GRC Analyst</dd></div>
            <div><dt>Credentials</dt><dd><a href="{{ sec.verify_url }}" target="_blank" rel="noopener noreferrer" aria-label="CompTIA Security+, verify on {{ sec.verify_site }}">CompTIA Security+</a><a href="{{ aws.verify_url }}" target="_blank" rel="noopener noreferrer" aria-label="AWS Certified Cloud Practitioner, verify on {{ aws.verify_site }}">AWS Certified Cloud Practitioner</a><a href="{{ '/experience/' | relative_url }}#education">M.S. Cybersecurity Mgmt</a></dd></div>
            <div><dt>Lab stack</dt><dd>Wazuh / Sysmon / Atomic Red Team</dd></div>
            <div><dt>SIEM</dt><dd>Wazuh / Splunk</dd></div>
            <div><dt>Automation</dt><dd>Python / PowerShell</dd></div>
            <div><dt>Location</dt><dd>Chantilly, VA (DMV)</dd></div>
            <div><dt>Availability</dt><dd>Open to roles, relocation-ready</dd></div>
        </dl>
    </header>

    <section class="cv-block" id="projects" aria-labelledby="h-projects">
        <h2 id="h-projects">Lab &amp; Tooling Specs</h2>
        <table class="ruled t-tools" role="table" aria-labelledby="h-projects">
            <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Ref</th><th role="columnheader" scope="col">Unit</th><th role="columnheader" scope="col">Stack</th><th role="columnheader" scope="col">Figures</th><th role="columnheader" scope="col">Links</th></tr></thead>
            <tbody role="rowgroup">
                {% for item in site.data.home_featured %}
                <tr role="row">
                    <td role="cell" data-label="Ref" class="code">{{ item.id }}</td>
                    <th role="rowheader" scope="row" data-label="Unit"><a href="{{ item.writeup | relative_url }}">{{ item.title }}</a><span class="desc">{{ item.summary }}</span></th>
                    <td role="cell" data-label="Stack">{{ item.stack }}</td>
                    <td role="cell" data-label="Figures">{% for f in item.figures %}<span class="fig"><b>{{ f.n }}</b> {{ f.of }}</span>{% endfor %}</td>
                    <td role="cell" data-label="Links" class="links"><a href="{{ item.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ item.title }} repo">Repo</a><a href="{{ item.writeup | relative_url }}" aria-label="{{ item.title }} write-up">Write-up</a></td>
                </tr>
                {% endfor %}
            </tbody>
        </table>
        <div class="subs">
            {% for item in site.data.home_featured %}{% if item.findings %}
            <table class="ruled t-find" role="table">
                <caption>{{ item.findings_title }}</caption>
                <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">ID</th><th role="columnheader" scope="col">Item</th><th role="columnheader" scope="col">Result</th></tr></thead>
                <tbody role="rowgroup">
                    {% for f in item.findings %}<tr role="row"><td role="cell" data-label="ID" class="code">{{ f.id }}</td><td role="cell" data-label="Item">{{ f.what }}</td><td role="cell" data-label="Result"{% if f.ok %} class="is-ok"{% endif %}>{{ f.status }}</td></tr>
                    {% endfor %}
                </tbody>
            </table>
            {% endif %}{% endfor %}
        </div>
        <figure class="exhibit">
            <a href="{{ '/public/projects/soc-home-lab/wazuh-92040-local-account-alert.webp' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/public/projects/soc-home-lab/wazuh-92040-local-account-alert.webp' | relative_url }}" alt="Wazuh events list with rule 92040, net1.exe user creation, highlighted at level 12 among level 3 and 4 alerts" width="1890" height="638" loading="lazy" decoding="async"></a>
            <figcaption>Wazuh events from the local account test (T1136.001). The highlighted alert is level 12; the ones around it stayed at level 3 to 4.</figcaption>
        </figure>
        <p class="cv-aside"><a href="{{ '/projects/' | relative_url }}">All projects</a></p>
    </section>

    <section class="cv-block" id="skills" aria-labelledby="h-skills">
        <h2 id="h-skills">Domain Matrix</h2>
        <table class="ruled t-domain" role="table" aria-labelledby="h-skills">
            <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Domain</th><th role="columnheader" scope="col">Tools and frameworks</th><th role="columnheader" scope="col">Where I used them</th></tr></thead>
            <tbody role="rowgroup">
                {% for col in site.data.skill_columns %}
                <tr role="row">
                    <th role="rowheader" scope="row" data-label="Domain">{{ col.title }}</th>
                    <td role="cell" data-label="Tools"><ul class="cells">{% for item in col.items %}<li>{{ item }}</li>{% endfor %}</ul></td>
                    <td role="cell" data-label="Used for"><ul class="proof">{% for e in col.evidence %}<li>{{ e }}</li>{% endfor %}</ul></td>
                </tr>
                {% endfor %}
            </tbody>
        </table>
        <p class="cv-aside"><a href="{{ '/skills/' | relative_url }}">All skills, certifications and training</a></p>
    </section>

    <section class="cv-block" id="experience" aria-labelledby="h-experience">
        <h2 id="h-experience">Service History</h2>
        <table class="ruled t-hist" role="table" aria-labelledby="h-experience">
            <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Period</th><th role="columnheader" scope="col">Role</th><th role="columnheader" scope="col">Work</th></tr></thead>
            <tbody role="rowgroup">
                {% for job in site.data.experience %}
                <tr role="row">
                    <td role="cell" data-label="Period" class="num">{{ job.dates }}</td>
                    <th role="rowheader" scope="row" data-label="Role">{{ job.title }}<span class="org">{{ job.org }}</span></th>
                    <td role="cell" data-label="Work"><ul class="cv-list">{% for h in job.highlights %}<li>{{ h }}</li>{% endfor %}</ul></td>
                </tr>
                {% endfor %}
                {% for school in site.data.education %}
                <tr role="row">
                    <td role="cell" data-label="Period" class="num">{{ school.dates }}</td>
                    <th role="rowheader" scope="row" data-label="Degree">{% if school.link %}<a href="{{ school.link | relative_url }}">{{ school.title }}</a>{% else %}{{ school.title }}{% endif %}<span class="org">{{ school.org }}</span></th>
                    <td role="cell" data-label="Detail"><ul class="cv-list">{% for h in school.highlights %}<li>{{ h }}</li>{% endfor %}</ul></td>
                </tr>
                {% endfor %}
            </tbody>
        </table>
        <p class="cv-aside"><a href="{{ '/experience/' | relative_url }}">Full experience and education</a></p>
    </section>

    <section class="cv-block" id="about" aria-labelledby="h-about">
        <h2 id="h-about">Background</h2>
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
        <dl class="spec spec-contact">
            <div><dt>Email</dt><dd><a href="mailto:{{ site.email }}">{{ site.email }}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href="{{ site.linkedin_url }}" target="_blank" rel="noopener noreferrer">linkedin.com/in/harshilmodi2910</a></dd></div>
            <div><dt>GitHub</dt><dd><a href="https://github.com/{{ site.github_username }}" target="_blank" rel="noopener noreferrer">github.com/{{ site.github_username }}</a></dd></div>
            <div><dt>Resume</dt><dd><a href="{{ '/Harshil_Modi_Resume.pdf' | relative_url }}" download>Harshil_Modi_Resume.pdf</a></dd></div>
            <div><dt>Open to</dt><dd>SOC, GRC, and security analyst roles</dd></div>
        </dl>
    </section>

</div>
