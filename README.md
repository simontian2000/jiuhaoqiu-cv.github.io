# 九号球 / NO.9 — Modular CV Website

This is a bilingual, data-driven static CV site for GitHub Pages.

## Repository

`simontian2000/jiuhaoqiu-cv.github.io`

## Expected Pages URL

`https://simontian2000.github.io/jiuhaoqiu-cv.github.io/`

## Project structure

```text
jiuhaoqiu-cv-v2.1/
├── index.html
├── data/
│   ├── profile.json
│   ├── experience.json
│   ├── projects.json
│   ├── education.json
│   └── skills.json
├── i18n/
│   ├── zh-CN.json
│   └── en.json
├── assets/
│   ├── css/style.css
│   └── js/main.js
├── CONTENT-GUIDE.md
├── README.md
├── DEPLOY.txt
└── .nojekyll
```

## Edit content without touching HTML/CSS/JavaScript

- Personal name, role, summary, links and top metrics: `data/profile.json`
- Work history: `data/experience.json`
- Projects and project status: `data/projects.json`
- Education: `data/education.json`
- Skills: `data/skills.json`
- Interface labels and navigation: `i18n/zh-CN.json` and `i18n/en.json`
- Visual design: `assets/css/style.css`
- Rendering and language-switch behavior: `assets/js/main.js`

Most text fields use this format:

```json
{
  "zh": "中文内容",
  "en": "English content"
}
```

Update both language values together. JSON syntax must remain valid: use double quotes, commas between fields, and no trailing comma after the last item.

## Visibility and ordering

Most work, project, education and skill entries support:
- `"visible": true` to show an entry, or `"visible": false` to hide it.
- `"order": 1` to control its display order (smaller numbers appear first).

To add a project, append another object to `data/projects.json`, assign a unique `id`, `order`, and `visible`, and provide Chinese and English text.

## Deployment

Upload the contents of this package to the repository root while preserving every folder. In GitHub, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, and save.

All CSS, JS and JSON references are relative paths and support the GitHub Pages project subpath.
