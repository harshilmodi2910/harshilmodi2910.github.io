# harshilmodi2910.github.io

Personal portfolio of **Harshil Modi**, cybersecurity analyst. Live at **https://cyber.harshilmodi.com**.

Built with Jekyll and served by GitHub Pages.

## Structure

| Path | What it is |
|---|---|
| `index.md` | Homepage: hero with certification strip, then Featured Projects, Skills, Experience & Education, About, Contact |
| `_projects/` | One Markdown file per project (detail pages at `/projects/<name>/`) |
| `_data/home_featured.yml` | Featured project cards on the homepage (with the SOC lab picture slot) |
| `_data/skill_columns.yml` | The three skill columns on the homepage |
| `_data/experience.yml`, `_data/education.yml` | Work history (two `highlights` per role feed the homepage timeline) and education |
| `public/projects/<id>/cover.svg` | Cover art for featured projects |
| `_archive/resume/` | The old HTML resume page, set aside (not published); the PDF is `Harshil_Modi_Resume.pdf` |
| `_layouts/`, `style.css`, `polish.css`, `script.js`, `polish.js` | Theme and behavior |

## Run locally

```bash
bundle install
bundle exec jekyll serve
```

## Credits

Site design adapted from a template shared with permission by a friend.
