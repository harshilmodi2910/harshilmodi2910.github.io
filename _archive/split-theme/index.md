---
layout: default
description: "Harshil Modi, cybersecurity graduate (MS Cybersecurity Management, Nova Southeastern University) with hands-on experience in network monitoring, vulnerability scanning, SIEM detection, and GRC. CompTIA Security+ and AWS Cloud Practitioner."
split: true
---

{% assign sec = site.data.certifications.certifications | where: "short", "CompTIA Security+" | first %}
{% assign aws = site.data.certifications.certifications | where: "short", "AWS Cloud Practitioner" | first %}
<!-- Split screen: the sidebar stays put while the right column scrolls. Below 1024px the
     sidebar's parts join the page flow: section links as a sticky strip, then the intro. -->
<div class="cv split">

    <header class="split-side">
        <div class="side-intro">
            <img class="side-photo" src="{{ '/photos/harshil-portrait.webp' | relative_url }}?v=7" alt="Portrait of Harshil Modi" width="1100" height="1100" fetchpriority="high" decoding="async">
            <h1>Harshil Modi</h1>
            <p class="side-role">Cybersecurity Analyst | SOC &amp; GRC</p>
            <p class="side-bio">I build security automation tools in Python, run a Wazuh SOC home lab, and hold an M.S. in Cybersecurity Management from NSU.</p>
            <p class="side-open">Open to SOC, GRC, and security analyst roles. Chantilly, VA (DMV or relocation).</p>
        </div>
        <nav class="side-nav" aria-label="Sections">
            <ul>
                <li><a href="#about"><span>01</span>About</a></li>
                <li><a href="#projects"><span>02</span>Projects</a></li>
                <li><a href="#skills"><span>03</span>Skills</a></li>
                <li><a href="#experience"><span>04</span>Experience</a></li>
            </ul>
            <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch theme">
                <svg class="icon icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
                <svg class="icon icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
            </button>
        </nav>
        <div class="intro-links side-actions">
                <a class="cv-btn cv-btn-solid intro-resume" href="{{ '/Harshil_Modi_Resume.pdf' | relative_url }}" target="_blank" rel="noopener">View Resume</a>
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
    </header>

    <div class="split-main">
        <section class="cv-block" id="about" aria-labelledby="h-about">
            <h2 id="h-about">About</h2>
            <div class="about-text">
                <p>
                    I started out in IT support at a printing company in Ahmedabad, where most of the job was fixing whatever broke that day. After about a year
                    as a Python developer I moved into a network analyst role, and got more curious about why networks fail and how they get attacked.
                </p>
                <p>
                    That curiosity brought me to the U.S. for my master's at Nova Southeastern University, where a capstone on AI governance pulled me toward GRC
                    more than I expected. Longer term, I want to work where cloud security, GRC, and AI security overlap.
                </p>
            </div>
            <ul class="cred-strip" aria-label="Credentials">
                <li><a href="{{ sec.verify_url }}" target="_blank" rel="noopener noreferrer" aria-label="CompTIA Security+, verify on {{ sec.verify_site }}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>CompTIA Security+</a></li>
                <li><a href="{{ aws.verify_url }}" target="_blank" rel="noopener noreferrer" aria-label="AWS Certified Cloud Practitioner, verify on {{ aws.verify_site }}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H7a5 5 0 1 1 .9-9.9A6 6 0 0 1 19.5 11a4 4 0 0 1-2 8z"/></svg>AWS Certified Cloud Practitioner</a></li>
                <li><a href="{{ '/experience/' | relative_url }}#education"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 2 9l10 5 10-5z"/><path d="M6 11.2V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.8"/></svg>M.S. Cybersecurity Mgmt</a></li>
            </ul>
        </section>

        <section class="cv-block" id="projects" aria-labelledby="h-projects">
            <h2 id="h-projects">Featured Projects</h2>
            <div class="work-cards">
                {% for item in site.data.home_featured %}
                <article class="work-card">
                    <h3><a href="{{ item.writeup | relative_url }}">{{ item.title }}</a></h3>
                    <p class="work-text">{{ item.summary }}</p>
                    {% if item.metrics %}<p class="work-metrics">{% for m in item.metrics %}<span><b>{{ m.n }}</b> {{ m.of }}</span>{% endfor %}</p>{% endif %}
                    <div class="work-foot">
                        <ul class="tag-chips" aria-label="Tools">{% for tag in item.tags %}<li>{{ tag }}</li>{% endfor %}</ul>
                        <p class="project-links"><a href="{{ item.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ item.title }} repo">Repo</a><a href="{{ item.writeup | relative_url }}" aria-label="{{ item.title }} write-up">Write-up</a></p>
                    </div>
                </article>
                {% endfor %}
            </div>
            <p class="cv-aside"><a href="{{ '/projects/' | relative_url }}">All projects</a></p>
        </section>

        <section class="cv-block" id="skills" aria-labelledby="h-skills">
            <h2 id="h-skills">Skills</h2>
            {% for col in site.data.skill_columns %}
            <div class="skill-row">
                <h3>{{ col.title }}</h3>
                <div>
                    <ul class="skill-names">{% for item in col.items %}<li>{{ item }}</li>{% endfor %}</ul>
                    <ul class="skill-proof" aria-label="Where I used them">{% for e in col.evidence %}<li>{{ e }}</li>{% endfor %}</ul>
                </div>
            </div>
            {% endfor %}
            <p class="cv-aside"><a href="{{ '/skills/' | relative_url }}">All skills, certifications and training</a></p>
        </section>

        <section class="cv-block" id="experience" aria-labelledby="h-experience">
            <h2 id="h-experience">Experience &amp; Education</h2>
            <ol class="timeline">
                {% for job in site.data.experience %}
                <li>
                    <p class="role-date">{{ job.dates }}</p>
                    <div>
                        <h3>{{ job.title }}</h3>
                        <p class="cv-org">{{ job.org }}</p>
                        <ul class="cv-list">{% for h in job.highlights %}<li>{{ h }}</li>{% endfor %}</ul>
                    </div>
                </li>
                {% endfor %}
                {% for school in site.data.education %}
                <li>
                    <p class="role-date">{{ school.dates }}</p>
                    <div>
                        <h3>{% if school.link %}<a href="{{ school.link | relative_url }}">{{ school.title }}</a>{% else %}{{ school.title }}{% endif %}</h3>
                        <p class="cv-org">{{ school.org }}</p>
                        <ul class="cv-list">{% for h in school.highlights %}<li>{{ h }}</li>{% endfor %}</ul>
                    </div>
                </li>
                {% endfor %}
            </ol>
            <p class="cv-aside"><a href="{{ '/experience/' | relative_url }}">Full experience and education</a></p>
        </section>

        <footer class="split-foot">
            <p>&copy; {{ 'now' | date: "%Y" }} Harshil Modi</p>
            <p><a href="{{ '/contact/' | relative_url }}">Contact</a><a href="{{ '/skills/' | relative_url }}#certifications">Certifications</a></p>
        </footer>
    </div>
</div>
