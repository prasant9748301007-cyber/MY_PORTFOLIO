# Prasant Khadka — Developer Portfolio

Personal developer portfolio website built with React, Vite, HTML, CSS, and JavaScript.

## Local Development

```bash
npm install
npm run dev
```

## Testing & Production Build

```bash
npm test
npm run build
npm run preview
```

## Updating Content

All personal information, skills, education, and project entries live in [`src/data/portfolio.js`](src/data/portfolio.js):

1. **Profile Photo**: Place your image in `public/` (e.g., `public/profile.jpg`) and update `PERSONAL_INFO.profileImage` to `'/profile.jpg'`.
2. **Projects, Skills & Education**: Add or edit entries in `PROJECTS`, `SKILL_CATEGORIES`, and `EDUCATION_LIST`.
3. **Deploy Changes**: Commit and push to the `main` branch. The GitHub Actions workflow in `.github/workflows/deploy.yml` automatically runs tests, builds `dist/`, and deploys to GitHub Pages.
