---
layout: default
description: "Harshil Modi, cybersecurity graduate (MS Cybersecurity Management, Nova Southeastern University) with hands-on experience in network monitoring, vulnerability scanning, SIEM detection, and GRC. CompTIA Security+ and AWS Cloud Practitioner."
---

{% assign sec = site.data.certifications.certifications | where: "short", "CompTIA Security+" | first %}
{% assign aws = site.data.certifications.certifications | where: "short", "AWS Cloud Practitioner" | first %}
<div class="cv deck">

    <header class="brief">
        <img class="brief-photo" src="{{ '/photos/harshil-portrait.webp' | relative_url }}?v=7" alt="Harshil Modi" width="1100" height="1100" fetchpriority="high" decoding="async">
        <div class="brief-text">
            <h1>Harshil Modi</h1>
            <p class="brief-role">Cybersecurity Analyst | SOC &amp; GRC</p>
            <p class="brief-line">I build security automation tools in Python, run a home SOC lab on Wazuh, and recently finished my M.S. in Cybersecurity Management at NSU.</p>
        </div>
        <div class="intro-links">
            <a class="cv-btn cv-btn-solid intro-resume" href="{{ '/Harshil_Modi_Resume.pdf' | relative_url }}" target="_blank" rel="noopener">View Resume</a>
            <a class="intro-icon" href="https://github.com/harshilmodi2910" target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-tip="GitHub"> <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.33-1.3-1.69-1.3-1.69-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg></a>
            <a class="intro-icon" href="{{ site.linkedin_url }}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-tip="LinkedIn"> <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></a>
            <a class="intro-icon" href="mailto:modi.harshil.2002@gmail.com" aria-label="Email" data-tip="Email"> <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a>
        </div>
        <ul class="cred-strip" aria-label="Credentials">
            <li><a href="{{ sec.verify_url }}" target="_blank" rel="noopener noreferrer" aria-label="CompTIA Security+, verify on {{ sec.verify_site }}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>CompTIA Security+</a></li>
            <li><a href="{{ aws.verify_url }}" target="_blank" rel="noopener noreferrer" aria-label="AWS Certified Cloud Practitioner, verify on {{ aws.verify_site }}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H7a5 5 0 1 1 .9-9.9A6 6 0 0 1 19.5 11a4 4 0 0 1-2 8z"/></svg>AWS Certified Cloud Practitioner</a></li>
            <li><a href="{{ '/experience/' | relative_url }}#education"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 2 9l10 5 10-5z"/><path d="M6 11.2V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.8"/></svg>M.S. Cybersecurity Mgmt</a></li>
        </ul>
    </header>

    <section class="cv-block" id="projects" aria-labelledby="h-projects">
        <h2 id="h-projects">Runbooks</h2>
        <div class="cards">
            {% for pb in site.data.home_featured %}
            <article class="sop" aria-labelledby="{{ pb.id }}">
                <header class="sop-head">
                    <span class="sop-id">{{ pb.id }}</span>
                    <h3 id="{{ pb.id }}">{% if pb.writeup %}<a href="{{ pb.writeup | relative_url }}">{{ pb.title }}</a>{% else %}{{ pb.title }}{% endif %}{% if pb.sub %} <span class="sop-sub">{{ pb.sub }}</span>{% endif %}</h3>
                    <ul class="pills" aria-label="Status and scope">{% for p in pb.pills %}<li>{{ p }}</li>{% endfor %}</ul>
                </header>
                <div class="sop-body">
                    <div>
                        <p class="sop-summary">{{ pb.summary }}</p>
                        <h4>Prerequisites</h4>
                        <ul class="needs">{% for n in pb.needs %}<li>{{ n }}</li>{% endfor %}</ul>
                    </div>
                    <div>
                        <h4>Procedure</h4>
                        {% if pb.tools %}
                        <ul class="sop-tools">
                            {% for t in pb.tools %}
                            <li><h5>{{ t.name }}</h5><p class="project-links"><a href="{{ t.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ t.name }} repo">Repo</a><a href="{{ t.writeup | relative_url }}" aria-label="{{ t.name }} write-up">Write-up</a></p><p>{{ t.summary }}</p><code class="cmd">{{ t.run }}</code></li>
                            {% endfor %}
                        </ul>
                        {% else %}
                        <ol class="steps">{% for st in pb.steps %}<li><p>{{ st.text }}</p>{% if st.run %}<code class="cmd">{{ st.run }}</code>{% endif %}</li>{% endfor %}</ol>
                        {% endif %}
                    </div>
                </div>
                <details class="drawer"{% if pb.open %} open{% endif %}>
                    <summary><h4>Expected Output &amp; Verification</h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
                    <div class="drawer-body">
                        {% if pb.exhibit %}
                        <figure class="exhibit">
                            <a href="{{ pb.exhibit | relative_url }}" target="_blank" rel="noopener"><img src="{{ pb.exhibit | relative_url }}" alt="{{ pb.exhibit_alt }}" width="1890" height="638" loading="lazy" decoding="async"></a>
                            <figcaption>{{ pb.exhibit_caption }}</figcaption>
                        </figure>
                        {% endif %}
                        <div>
                            <h5>{{ pb.checks_title }}</h5>
                            <ul class="checks">
                                {% for c in pb.checks %}<li><span class="check-what">{{ c.what }}</span><span class="check-id">{{ c.id }}</span><span class="status{% if c.ok %} is-ok{% endif %}">{{ c.status }}</span></li>
                                {% endfor %}
                            </ul>
                        </div>
                        {% if pb.verify %}
                        <div>
                            <h5>How it is verified</h5>
                            <ul class="needs">{% for v in pb.verify %}<li>{{ v }}</li>{% endfor %}</ul>
                        </div>
                        {% endif %}
                    </div>
                </details>
                {% if pb.repo %}<footer class="sop-foot"><p class="project-links"><a href="{{ pb.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ pb.title }} repo">Repo</a><a href="{{ pb.writeup | relative_url }}" aria-label="{{ pb.title }} write-up">Write-up</a></p></footer>{% endif %}
            </article>
            {% endfor %}
        </div>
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
        <h2 id="h-experience">Operational Timeline</h2>
        <ol class="line">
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
        </ol>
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
            <p>Open to SOC, GRC, and security analyst roles. <span>Chantilly, VA (DMV or relocation).</span></p>
            <div class="contact-actions">
                <a class="cv-btn cv-btn-solid" href="mailto:{{ site.email }}">Email</a>
                <a class="cv-btn" href="{{ site.linkedin_url }}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a class="cv-btn" href="https://github.com/{{ site.github_username }}" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a class="cv-btn" href="{{ '/Harshil_Modi_Resume.pdf' | relative_url }}" download>Resume (PDF)</a>
            </div>
        </div>
    </section>

</div>
