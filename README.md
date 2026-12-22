# harshilmodi2910.github.io

Personal portfolio of **Harshil Modi**, cybersecurity analyst. Live at **https://cyber.harshilmodi.com**.

Built with Jekyll and served by GitHub Pages.

## Structure

| Path | What it is |
|---|---|
| `index.md` | Homepage: split screen with a sticky sidebar (intro, section links, resume, theme) and 01 About, 02 Featured Projects, 03 Skills, 04 Experience & Education |
| `_projects/` | One Markdown file per project (detail pages at `/projects/<name>/`) |
| `_data/home_featured.yml` | Featured project cards on the homepage |
| `_data/skill_columns.yml` | The three skill groups on the homepage |
| `_data/experience.yml`, `_data/education.yml` | Work history (two `highlights` per role feed the homepage timeline) and education |
| `public/projects/<id>/cover.svg` | Cover art for featured projects |
| `_archive/resume/` | The old HTML resume page, set aside (not published); the PDF is `Harshil_Modi_Resume.pdf` |
| `_archive/bento-theme/`, `_archive/ledger-theme/`, `_archive/terminal-theme/` | Earlier themes, set aside (not published) |
| `_layouts/`, `style.css`, `script.js` | Theme and behavior |

## Run locally

```bash
bundle install
bundle exec jekyll serve
```

## Credits

Site design adapted from a template shared with permission by a friend.
