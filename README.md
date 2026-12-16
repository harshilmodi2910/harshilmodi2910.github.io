# harshilmodi2910.github.io

Personal portfolio of **Harshil Modi**, cybersecurity analyst. Live at **https://cyber.harshilmodi.com**.

Built with Jekyll and served by GitHub Pages.

## Structure

| Path | What it is |
|---|---|
| `index.md` | Homepage: hero, about and skills, education, experience, projects, certifications |
| `_projects/` | One Markdown file per project (detail pages at `/projects/<name>/`) |
| `_data/featured_projects.yml` | Projects shown as large cards on the homepage |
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
