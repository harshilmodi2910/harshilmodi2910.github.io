---
layout: default
description: "Harshil Modi, cybersecurity graduate (MS Cybersecurity Management, Nova Southeastern University) with hands-on experience in network monitoring, vulnerability scanning, SIEM detection, and GRC. CompTIA Security+ and AWS Cloud Practitioner."
---

{% assign sec = site.data.certifications.certifications | where: "short", "CompTIA Security+" | first %}
{% assign aws = site.data.certifications.certifications | where: "short", "AWS Cloud Practitioner" | first %}
<div class="cv ledger">

    <!-- Brief: who, what, where, and the credentials. Text left, portrait right. -->
    <header class="ledger-hero">
        <div class="brief-text">
            <p class="ledger-tag">STATUS // ACTIVE CANDIDATE · SOC &amp; GRC</p>
            <h1>Harshil Modi</h1>
            <p class="ledger-statement">Detection engineering, compliance automation, and network triage backed by hands-on labs and Python tooling.</p>
            <dl class="brief-facts">
                <div><dt>Open to</dt><dd>SOC, GRC, and security analyst roles (DMV or relocation)</dd></div>
                <div><dt>Based in</dt><dd>Chantilly, VA</dd></div>
                <div><dt>Credentials</dt><dd>
                    <ul class="cred-strip">
                        <li><a href="{{ sec.verify_url }}" target="_blank" rel="noopener noreferrer" aria-label="CompTIA Security+, verify on {{ sec.verify_site }}">CompTIA Security+</a></li>
                        <li><a href="{{ aws.verify_url }}" target="_blank" rel="noopener noreferrer" aria-label="AWS Certified Cloud Practitioner, verify on {{ aws.verify_site }}">AWS Certified Cloud Practitioner</a></li>
                        <li>M.S. Cybersecurity Mgmt</li>
                    </ul>
                </dd></div>
            </dl>
            <div class="intro-links">
                <a class="btn-brief" href="{{ '/Harshil_Modi_Resume.pdf' | relative_url }}" target="_blank" rel="noopener">View Resume</a>
                <a class="intro-icon" href="https://github.com/harshilmodi2910" target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-tip="GitHub">
                    <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.33-1.3-1.69-1.3-1.69-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>
                </a>
                <a class="intro-icon" href="{{ site.linkedin_url }}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-tip="LinkedIn">
                    <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
                </a>
                <a class="intro-icon" href="mailto:modi.harshil.2002@gmail.com" aria-label="Email" data-tip="Email">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                </a>
            </div>
        </div>
        <figure class="ledger-portrait">
            <img src="{{ '/photos/harshil-portrait.webp' | relative_url }}?v=7" alt="Harshil Modi" width="1100" height="1100" fetchpriority="high" decoding="async">
            <figcaption class="ledger-index">SEC+ · AWS CCP · MS CYBER</figcaption>
        </figure>
    </header>

    <!-- The section ids stay as they were, so links already shared keep working -->
    <section class="cv-block ledger-section" id="projects" aria-labelledby="h-projects">
        <h2 id="h-projects">Artifacts</h2>
        <div class="cv-body">
            {% for item in site.data.home_featured %}
            <article class="ledger-row">
                <header class="ledger-row-head">
                    <h3>{% if item.writeup %}<a href="{{ item.writeup | relative_url }}">{{ item.title }}</a>{% else %}{{ item.title }}{% endif %}</h3>
                    {% if item.summary %}<p class="artifact-summary">{{ item.summary }}</p>{% endif %}
                </header>
                <p class="ledger-tag">{{ item.area }}</p>
                {% if item.exhibit %}
                <figure class="exhibit">
                    <a href="{{ item.exhibit | relative_url }}" target="_blank" rel="noopener"><img src="{{ item.exhibit | relative_url }}" alt="{{ item.exhibit_alt }}" width="1890" height="638" loading="lazy" decoding="async"></a>
                    <figcaption>{{ item.exhibit_caption }}</figcaption>
                </figure>
                {% endif %}
                {% if item.findings %}
                <table class="ledger-table">
                    <caption class="sr-only">{{ item.findings_title }}</caption>
                    <thead><tr>{% for h in item.findings_head %}<th scope="col">{{ h }}</th>{% endfor %}</tr></thead>
                    <tbody>
                        {% for f in item.findings %}
                        <tr><td class="ledger-id">{{ f.id }}</td><td>{{ f.what }}</td><td class="ledger-status"><span class="status{% if f.ok %} is-ok{% endif %}">{{ f.status }}</span></td></tr>
                        {% endfor %}
                    </tbody>
                </table>
                {% endif %}
                {% if item.tools %}
                <ul class="tool-rows">
                    {% for tool in item.tools %}
                    <li>
                        <h4>{{ tool.repo | split: '/' | last }}</h4>
                        <p>{{ tool.summary }}</p>
                        <p class="ledger-links"><a href="{{ tool.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ tool.name }} repo">Repo</a><a href="{{ tool.writeup | relative_url }}" aria-label="{{ tool.name }} write-up">Write-up</a></p>
                    </li>
                    {% endfor %}
                </ul>
                {% endif %}
                <footer class="artifact-foot">
                    {% if item.repo %}<p class="ledger-links"><a class="repo" href="{{ item.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ item.title }} repo">{{ item.repo | split: '/' | last }}</a><a href="{{ item.writeup | relative_url }}" aria-label="{{ item.title }} write-up">Write-up</a></p>{% endif %}
                    <p class="artifact-tools">{{ item.tags | join: ', ' }}</p>
                </footer>
            </article>
            {% endfor %}
            <p class="cv-aside"><a href="{{ '/projects/' | relative_url }}">All projects</a></p>
        </div>
    </section>

    <section class="cv-block ledger-section" id="skills" aria-labelledby="h-skills">
        <h2 id="h-skills">Capabilities Matrix</h2>
        <div class="cv-body">
            <table class="ledger-table matrix">
                <thead><tr><th scope="col">Area</th><th scope="col">Tools and frameworks</th><th scope="col">Where I used them</th></tr></thead>
                <tbody>
                    {% for row in site.data.skill_columns %}
                    <tr>
                        <th scope="row">{{ row.title }}</th>
                        <td>{{ row.items | join: ', ' }}</td>
                        <td><ul>{% for e in row.evidence %}<li>{{ e }}</li>{% endfor %}</ul></td>
                    </tr>
                    {% endfor %}
                </tbody>
            </table>
            <p class="cv-aside"><a href="{{ '/skills/' | relative_url }}">All skills, certifications and training</a></p>
        </div>
    </section>

    <section class="cv-block ledger-section" id="experience" aria-labelledby="h-experience">
        <h2 id="h-experience">Experience</h2>
        <div class="cv-body">
            <ol class="record">
                {% for job in site.data.experience %}
                <li>
                    <p class="record-date">{{ job.dates }}</p>
                    <div>
                        <h3>{{ job.title }}</h3>
                        <p class="cv-org">{{ job.org }}</p>
                        <ul class="cv-list">{% for h in job.highlights %}<li>{{ h }}</li>{% endfor %}</ul>
                    </div>
                </li>
                {% endfor %}
            </ol>
            <h3 class="record-title">Education</h3>
            <ol class="record">
                {% for school in site.data.education %}
                <li>
                    <p class="record-date">{{ school.dates }}</p>
                    <div>
                        <h3>{% if school.link %}<a href="{{ school.link | relative_url }}">{{ school.title }}</a>{% else %}{{ school.title }}{% endif %}</h3>
                        <p class="cv-org">{{ school.org }}</p>
                        <ul class="cv-list">{% for h in school.highlights %}<li>{{ h }}</li>{% endfor %}</ul>
                    </div>
                </li>
                {% endfor %}
            </ol>
            <p class="cv-aside"><a href="{{ '/experience/' | relative_url }}">Full experience and education</a></p>
        </div>
    </section>

    <section class="cv-block ledger-section" id="about" aria-labelledby="h-about">
        <h2 id="h-about">Notes</h2>
        <div class="cv-body notes">
            <p class="cv-lead">
                I started out in IT support at a printing company in Ahmedabad. Most of the job was fixing whatever broke that day. Later I spent about a year
                as a Python developer and then moved into a network analyst role at Way to Web, where I got more curious about why networks fail and how they get attacked.
            </p>
            <p>
                That curiosity brought me to the U.S. for my master's in Cybersecurity Management at Nova Southeastern University, where a capstone on AI governance
                pulled me toward GRC more than I expected. Outside of class I build things to learn, and longer term I want to work where cloud security, GRC, and AI security overlap.
            </p>
        </div>
    </section>

    <section class="cv-block ledger-section" id="contact" aria-labelledby="h-contact">
        <h2 id="h-contact">Contact</h2>
        <div class="cv-body">
            <p class="contact-line">
                <span>Open to SOC, GRC, and security analyst roles.</span>
                <a href="mailto:{{ site.email }}">Email</a>
                <a href="{{ site.linkedin_url }}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://github.com/{{ site.github_username }}" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="{{ '/Harshil_Modi_Resume.pdf' | relative_url }}" download>Resume (PDF)</a>
            </p>
        </div>
    </section>

</div>
